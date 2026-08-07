using BE.Application_.DTOs.Auth;
using BE.Application_.Interfaces;
using BE.Domain;
using Microsoft.Extensions.Configuration;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using BCrypt.Net;
using System.Threading.Tasks;

namespace BE.Infrastructure.Services
{
    public class AuthService : IAuthService
    {
        public readonly IUserRepository _userRepository;
        public readonly IConfiguration _configuration;

        public AuthService(IUserRepository userRepository, IConfiguration configuration)
        {
            _userRepository = userRepository;
            _configuration = configuration;
        }

        public async Task<AuthResponse> LoginAsync(LoginRequest request)
        {
            // 1. Tìm user theo email
            var user = await _userRepository.GetUserByEmailAsync(request.Email);

            // 2. Kiểm tra user có tồn tại và mật khẩu giải mã có khớp không
            if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            {
                throw new Exception("Email hoặc mật khẩu không chính xác!");
            }

            // 3. Kiểm tra xem tài khoản có bị khóa không
            if (user.IsActive == false)
            {
                throw new Exception("Tài khoản của bạn đã bị khóa!");
            }

            // 4. Nếu mọi thứ hợp lệ, trả về AuthResponse kèm Token
            return new AuthResponse
            {
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role,
                Token = GenerateJwtToken(user)
            };
        }

        public async Task<AuthResponse> RegisterAsync(RegisterRequest request)
        {
            var existingUser = await _userRepository.GetUserByEmailAsync(request.Email);
            if (existingUser != null)
            {
                throw new Exception("Email đã tồn tại trong hệ thống!");
            }

            if (!string.IsNullOrEmpty(request.PhoneNumber))
            {
                var phoneExists = await _userRepository.IsPhoneNumberExistsAsync(request.PhoneNumber);
                if (phoneExists)
                {
                    throw new Exception("Số điện thoại đã tồn tại trong hệ thống!");
                }
            }

            var user = new User
            {
                FullName = request.FullName,
                Email = request.Email,
                PhoneNumber = request.PhoneNumber,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Gender = request.Gender,
                DateOfBirth = request.DateOfBirth,
                AvatarUrl = request.AvatarUrl,
                Address = request.Address,
                City = request.City,
                Role = "Customer",
                IsActive = true
            };

            await _userRepository.AddUserAsync(user);

            return new AuthResponse
            {
                FullName = user.FullName,
                Email = user.Email,
                Role = user.Role,
                Token = GenerateJwtToken(user)
            };
        }

        // Hàm helper dùng chung để tạo chuỗi Token
        private string GenerateJwtToken(User user)
        {
            var jwtSettings = _configuration.GetSection("JwtSettings");
            var key = Encoding.ASCII.GetBytes(jwtSettings["SecretKey"] ?? "DayLaMotChuoiBiMatSieuDaiVaAnToanChoDuAnNay");

            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new[]
                {
                    new Claim(ClaimTypes.NameIdentifier, user.UserId.ToString()),
                    new Claim(ClaimTypes.Email, user.Email),
                    new Claim(ClaimTypes.Role, user.Role ?? "Customer"),
                    new Claim(ClaimTypes.Name, user.FullName)
                }),
                // Token sẽ hết hạn sau 24 giờ
                Expires = DateTime.UtcNow.AddHours(24),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };

            var tokenHandler = new JwtSecurityTokenHandler();
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }
    }
}