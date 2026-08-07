using BE.Application_.DTOs.Auth;
using BE.Application_.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace BE.API.Controllers
{
        [ApiController]
        public class AuthController : ControllerBase
        {
            private readonly IAuthService _authService;

          
            public AuthController(IAuthService authService)
            {
                _authService = authService;
            }

            [HttpPost("register")] 
            public async Task<IActionResult> Register([FromBody] RegisterRequest request)
            {
                try
                {

                    var response = await _authService.RegisterAsync(request);
                    return Ok(response);
                }
                catch (Exception ex)
                {
                    return BadRequest(new { Message = ex.Message });
                }

            }

            [HttpPost("login")]
            public async Task<IActionResult> Login([FromBody] LoginRequest request)
            {
                try
                {
                    var response = await _authService.LoginAsync(request);
                    return Ok(response);
                }
                catch (Exception ex)
                {
                    return BadRequest(new { Message = ex.Message });
                }
            }
        }
    }

