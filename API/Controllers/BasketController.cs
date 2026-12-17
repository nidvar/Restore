using API.Data;
using API.DTOs;
using API.Entities;
using API.Extensions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

public class BasketController(StoreContext context): BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<BasketDto>> GetBasket()
    {
        var basket = await RetrieveBasket();
        if (basket == null) return new JsonResult(new {});
        return basket.ToDto();
    }

    [HttpPost]
    public async Task<ActionResult> AddItemToBasket(int productId, int quantity)
    {
        var basket = await RetrieveBasket();
        basket ??= CreateBasket();

        // get product
        var product = await context.Products.FindAsync(productId);
        if(product == null) return BadRequest("Problem adding item to basket");

        // add item to basket
        basket.AddItem(product, quantity);

        // save changes
        var result = await context.SaveChangesAsync();
        if(result > 0)
        {
            return CreatedAtAction(nameof(GetBasket), basket.ToDto());
        }

        return BadRequest("Problem updating basket");
    }

    [HttpDelete]
    public async Task<ActionResult> RemoveBasketItem(int productId, int quantity)
    {
        // get basket
        var basket = await RetrieveBasket();
        if(basket == null) return BadRequest("Problem removing item to basket");

        basket.RemoveItem(productId, quantity);
        // save changes
        var result = await context.SaveChangesAsync();
        if(result > 0)
        {
            System.Console.WriteLine("DELETED ITEM");
        }
        return Ok();
    }

    [HttpDelete("emptybasket")]
    public async Task<ActionResult> EmptyBasket()
    {
        var basket = await RetrieveBasket();
        if(basket == null) return BadRequest("Problem removing item to basket");
        basket.EmptyAllItems();
        await context.SaveChangesAsync();
        return Ok();
    }

    private async Task<Basket?> RetrieveBasket()
    {
         return await context.Baskets
            .Include(x => x.Items)
            .ThenInclude(x => x.Product)
            .FirstOrDefaultAsync(x => x.BasketId == Request.Cookies["basketId"]);
    }

    private Basket CreateBasket()
    {
        var basketId = Guid.NewGuid().ToString();
        var cookieOptions = new CookieOptions
        {
            IsEssential = true,
            Expires = DateTime.UtcNow.AddDays(30)
        };
        Response.Cookies.Append("basketId", basketId, cookieOptions);
        var basket = new Basket {BasketId = basketId};
        context.Baskets.Add(basket);
        return basket;
    }
}