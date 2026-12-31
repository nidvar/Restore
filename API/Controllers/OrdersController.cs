using System;
using System.Data;
using API.Data;
using API.DTOs;
using API.Entities.OrderAggregate;
using API.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

public class OrdersController(StoreContext context):BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<List<Order>>> GetOrders()
    {
        System.Console.WriteLine("get orders");
        var orders = await context.Orders
            .Include(x => x.OrderItems)
            .Where(x => x.BuyerEmail == User.GetUsername())
            .ToListAsync();
        
        return orders;
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Order>> GetOrderDetails(int id)
    {
        System.Console.WriteLine("get specific order");
        var order = await context.Orders
            .Where(x => x.BuyerEmail == User.GetUsername() && id == x.Id)
            .FirstOrDefaultAsync();

        if(order == null) return NotFound();

        return order;
    }

    [HttpPost]
    public async Task<ActionResult<Order>> CreateOrder(CreateOrderDto orderDto)
    {
        System.Console.WriteLine("creating order==================", Request.Cookies["basketId"]);
        var basket = await context.Baskets.GetBasketWithItems(Request.Cookies["basketId"]);

        System.Console.WriteLine("00000000000000000");
        System.Console.WriteLine(basket);
        System.Console.WriteLine(basket.Items.Count);
        System.Console.WriteLine(basket.PaymentIntentId);
        System.Console.WriteLine("11111111111111111");

        if(basket == null || basket.Items.Count == 0 || string.IsNullOrEmpty(basket.PaymentIntentId))
        {
            return BadRequest("Basket is empty or not found");
        }

        var items = CreateOrderItems(basket.Items);

        var subtotal = items.Sum(x => x.Price * x.Quantity);
        var deliveryFee = CalculateDeliveryFee(subtotal);

        var order = new Order
        {
            OrderItems = items,
            BuyerEmail = orderDto.ShippingAddress.Email,
            ShippingAddress = orderDto.ShippingAddress,
            DeliveryFee = deliveryFee,
            Subtotal = subtotal,
            PaymentSummary = orderDto.PaymentSummary,
            PaymentIntentId = basket.PaymentIntentId
        };

        context.Orders.Add(order);

        context.Baskets.Remove(basket);
        Response.Cookies.Delete("basketId");

        var result = await context.SaveChangesAsync() > 0;

        if(!result) return BadRequest("Problem creating order");

        System.Console.WriteLine("win !!!!!!!!");

        return CreatedAtAction(nameof(GetOrderDetails), new {id = order.Id}, order);
    }

    private long CalculateDeliveryFee(long subtotal)
    {
        var fee = subtotal * 0.1;
        return (long)fee;
    }

    private List<OrderItem> CreateOrderItems(List<BasketItem> items)
    {
        System.Console.WriteLine("create order items");
        var orderItems = new List<OrderItem>();

        foreach(var item in items)
        {
            if(item.Product.QuantityInStock < item.Quantity) return null;

            var orderItem = new OrderItem
            {
                ItemOrdered = new ProductItemOrdered
                {
                    ProductId = item.ProductId,
                    PictureUrl = item.Product.PictureUrl,
                    Name = item.Product.Name
                },
                Price = item.Product.Price,
                Quantity = item.Quantity
            };
            orderItems.Add(orderItem);

            item.Product.QuantityInStock -= item.Quantity;
        }

        return orderItems;
    }
}