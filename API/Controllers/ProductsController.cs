using API.Data;
using API.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    public class ProductsController(StoreContext context) : BaseApiController
    {
        [HttpGet]
        public async Task<ActionResult<List<Product>>> GetProducts(string? orderBy, int? perPage, int? currentPage)
        {
            if(orderBy == "asc")
            {
                var asc = await context.Products
                .OrderBy(p => p.Price)
                .ToListAsync();
                return asc;
            }else if(orderBy == "desc")
            {
                var desc = await context.Products
                .OrderByDescending(p => p.Price)
                .ToListAsync();
                return desc;
            }
            else
            {
                return await context.Products.ToListAsync();
            }
        }

        [HttpGet("search")]
        public async Task<ActionResult<List<Product>>> GetSearchedProducts(string? orderBy, int? perPage, int? currentPage, string searchQuery)
        {
            if(string.IsNullOrEmpty(searchQuery)) return await context.Products.ToListAsync();
            var lowerCaseSearchTerm = searchQuery.Trim().ToLower();
            System.Console.WriteLine(lowerCaseSearchTerm);

            if(orderBy == "asc")
            {
                var asc = await context.Products
                .Where(p=>p.Name.ToLower().Contains(lowerCaseSearchTerm))
                .OrderBy(p => p.Price)
                .ToListAsync();
                return asc;
            }else if(orderBy == "desc")
            {
                var desc = await context.Products
                .Where(p=>p.Name.ToLower().Contains(lowerCaseSearchTerm))
                .OrderByDescending(p => p.Price)
                .ToListAsync();
                return desc;
            }
            else
            {
                return await context.Products
                .Where(p=>p.Name.ToLower().Contains(lowerCaseSearchTerm))
                .ToListAsync();
            }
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
