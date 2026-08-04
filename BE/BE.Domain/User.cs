using Microsoft.Identity.Client;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class User
    {
        [Key]
        [Column("user_id")]
        public int UserId { get; set; }


        [Required]
        [StringLength(100)]
        [Column("full_name")]
        public string FullName { get; set; }  
        
        [Required]
        [StringLength(100)]
        [Column("email")]
        public string Email { get; set; }

        [Required]
        [StringLength(15)]
        [Column("phone_number")]
        public string PhoneNumber { get; set; }

        [Required]
        [StringLength(255)]
        [Column("password_hash")]
        public string PasswordHash { get; set; }


        [StringLength(10)]
        [Column("gender")]
        public string Gender { get; set; }


        [Column("date_of_birth")]

        public DateTime? DateOfBirth { get; set; }


        [StringLength(500)]
        [Column("avatar_url")]
        public string AvatarUrl { get; set; }


        [StringLength(255)]
        [Column("address")]
        public string Address { get; set; } 


        [StringLength(100)]
        [Column("city")]
        public string City { get; set; }


        [StringLength(20)]
        [Column("role")]
        public string Role { get; set; } = "Customer"; // e.g., "Admin", "User", "Moderator"

        public bool? IsActive { get; set; } = true;
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("create_at")]
        public DateTime? CreatedAt { get; set; } = DateTime.UtcNow;  


        [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
        [Column("update_at")] 
        public DateTime? UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
