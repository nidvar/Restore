using System;
using API.Data;
using API.DTOs;
using API.Extensions;
using API.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

public class PaymentsController(PaymentsService paymentsService, StoreContext context):BaseApiController
{
    [HttpPost]
    public async Task<ActionResult<BasketDto>>CreateUpdatePaymentIntent()
    {
        var basket = await context.Baskets.GetBasketWithItems(Request.Cookies["basketId"]);

        if(basket == null) return BadRequest("Basket problem");

        var intent = await paymentsService.CreateUpdatePaymentIntent(basket);

        if(intent == null) return BadRequest("Problem creating payment intent");

        basket.PaymentIntentId ??= intent.Id;
        basket.ClientSecret ??=intent.ClientSecret;

        if (context.ChangeTracker.HasChanges())
        {
            var result = await context.SaveChangesAsync() > 0;
            if(!result) return BadRequest("problem updating basket with intent");
        }
        return basket.ToDto();
    }
}
