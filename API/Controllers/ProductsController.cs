using API.Data;
using API.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    public class ProductsController(StoreContext context) : BaseApiController
    {
        private async Task<ActionResult> ProductsQuery(IQueryable<Product> productEntity, string? orderBy, int perPage, int currentPage, string? searchQuery, string? type)
        {
            if(orderBy == "asc")
            {
                productEntity = productEntity
                .OrderBy(p => p.Price);
            }

            if(orderBy == "desc")
            {
                productEntity = productEntity
                .OrderByDescending(p => p.Price);
            }

            if (!string.IsNullOrWhiteSpace(searchQuery))
            {
                productEntity = productEntity.Where(p=>p.Name.ToLower().Contains(searchQuery));
            }

            if (!string.IsNullOrWhiteSpace(type))
            {
                productEntity = productEntity.Where(p=>p.Type.ToLower().Contains(type));
            }

            var totalItems = await productEntity.CountAsync();
            var pagesToSkip = perPage * (currentPage-1);

            var products = await productEntity
                .Skip(pagesToSkip)
                .Take(perPage)
                .ToListAsync();

            return Ok(new
            {
                products,
                totalItems
            });
        }

        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetProducts(string? orderBy, int perPage, int currentPage, string? searchQuery, string? type)
        {
            var lowerCaseSearchTerm = searchQuery?.Trim().ToLower() ?? "";
            var product = context.Products.AsQueryable();

            return await ProductsQuery(
                product,
                orderBy,
                perPage,
                currentPage,
                lowerCaseSearchTerm,
                type
            );
        }

        [HttpGet("id={id}")]
        public async Task<ActionResult<Product>> GetProduct(int id)
        {
            var product = await context.Products.FindAsync(id);
            if(product ==null) return NotFound();
            return product;
        }
    }
}
