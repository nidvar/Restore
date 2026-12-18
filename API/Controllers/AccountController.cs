using System;
using API.DTOs;
using API.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

public class AccountController(SignInManager<User> signInManager): BaseApiController
{
    [HttpPost("register")]
    public async Task<ActionResult>RegisterUser(RegisterDto registerDto)
    {
        var user = new User{UserName = registerDto.Email, Email = registerDto.Email};
        var result = await signInManager.UserManager.CreateAsync(user, registerDto.Password);
        if (!result.Succeeded)
        {
            foreach(var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }
            return ValidationProblem();
        }
        await signInManager.UserManager.AddToRoleAsync(user, "Member");
        return new JsonResult(new
        {
            message = "User successfully created"
        });
    }

    [HttpGet("user-info")]
    public async Task<ActionResult>GetUserInfo()
    {
        if(User.Identity?.IsAuthenticated == false) return NoContent();
        var user = await signInManager.UserManager.GetUserAsync(User);
        if(user == null) return Unauthorized();
        var roles = await signInManager.UserManager.GetRolesAsync(user);
        return new JsonResult(new
        {
            Email = user.Email,
            UserName = user.UserName,
            Roles = roles
        });
    }

    [HttpPost("logout")]
    public async Task<ActionResult> Logout()
    {
        System.Console.WriteLine("---------------- logging out");
        await signInManager.SignOutAsync();
        return new JsonResult(new { message = "logged out"});
    }

    [HttpPost("address")]
    public async Task<ActionResult<Address>> CreateUpdateAddress(Address address)
    {
        System.Console.WriteLine("---------------- Address create");
        var user = await signInManager.UserManager.Users
            .Include(x => x.Address)
            .FirstOrDefaultAsync(x => x.UserName == User.Identity!.Name);

        System.Console.WriteLine("000000");

        if (user == null) return Unauthorized();

        System.Console.WriteLine("111111");

        user.Address = address;

        var result = await signInManager.UserManager.UpdateAsync(user);

        return Ok(user.Address);
    }

    [Authorize]
    [HttpGet("address")]
    public async Task<ActionResult<Address>> GetSavedAddress()
    {
        System.Console.WriteLine("---------------- Address get");

        var address = await signInManager.UserManager.Users
            .Where(x => x.UserName == User.Identity!.Name)
            .Select(x => x.Address)
            .FirstOrDefaultAsync();

        System.Console.WriteLine("111111");

        if(address == null) return NoContent();

        return address;
    }

    [HttpDelete("delete-user-account")]
    public async Task<ActionResult> DeleteUser()
    {
        var user = await signInManager.UserManager.GetUserAsync(User);

        if (user == null)
        {
            return Unauthorized("User not found.");
        };

        var result = await signInManager.UserManager.DeleteAsync(user);

        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        await signInManager.SignOutAsync();

        Console.WriteLine("DELETED USER");

        return Ok(new
        {
            message = "Account successfully deleted."
        });
    }

    [HttpGet("get-all-users")]
    public async Task<ActionResult> GetAllUsers()
    {
        var allUsers = await signInManager.UserManager.Users
            .ToListAsync();
        return Ok(new
        {
            allUsers
        });
    }

    [HttpDelete("delete-all-users")]
    public async Task<ActionResult> DeleteAllUsers()
    {
        var allUsers = await signInManager.UserManager.Users
            .ToListAsync();

        foreach (var user in allUsers)
        {
            var result = await signInManager.UserManager.DeleteAsync(user);

            if (!result.Succeeded)
            {
                foreach (var error in result.Errors)
                {
                    Console.WriteLine(
                        $"Failed to delete {user.Email}: {error.Code} - {error.Description}"
                    );
                }
            }
            else
            {
                Console.WriteLine($"Deleted: {user.Email}");
            }
        }

        return Ok("Deletion process completed.");
    }

}