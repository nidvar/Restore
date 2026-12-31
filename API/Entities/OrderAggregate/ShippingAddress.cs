using System;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;

namespace API.Entities.OrderAggregate;

[Owned]
public class ShippingAddress
{
    public required string Name { get; set; }
    public required string Line1 { get; set; }
    public required string City { get; set; }
    public required string State { get; set; }

    [JsonPropertyName("post_code")]
    public required string PostCode { get; set; }
    public required string Country { get; set; }
    public required string Email { get; set; }
}
