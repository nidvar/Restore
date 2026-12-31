using System;
using API.Entities;
using API.Entities.OrderAggregate;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class StoreContext(DbContextOptions options) : IdentityDbContext<User>(options)
{
    public required DbSet<Product> Products { get; set; }
    public required DbSet<Basket> Baskets { get; set; }
    public required DbSet<Order> Orders { get; set; }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<IdentityRole>()
            .HasData(
                new IdentityRole {Id="d8abcc2c-4cc5-4d78-a5cc-8d4e119f14c0", ConcurrencyStamp="Member", Name = "Member", NormalizedName = "MEMBER"},
                new IdentityRole {Id="a8e7768b-e8eb-45ea-a852-aeaf4c95549a", ConcurrencyStamp="Admin", Name = "Admin", NormalizedName = "ADMIN"}
            );
    }
}
