using BE.Domain;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Application_.Interfaces
{
    public interface IUserRepository
    {
        Task<User> GetUserByEmailAsync(string email);
        Task<bool> IsPhoneNumberExistsAsync(string phoneNumber);
        Task AddUserAsync(User user);
    }
}
