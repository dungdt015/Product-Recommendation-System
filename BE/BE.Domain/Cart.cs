using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Security;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class Cart
    {


        [Key]
        [Column("cart_id")]
        public int CartId { get; set; }

        [Column("user_id")]
        public int? UserId { get; set; }


        [ForeignKey("UserId")]
        public virtual User User { get; set; }


        [StringLength(100)]
        [Column("session_id")]
        public string SessionId { get; set; }


        [StringLength(100)]
        [Column("update_at")]
        public DateTime UpdatedAt { get; set; }= DateTime.UtcNow;


         

        public virtual ICollection<CartItem> CartItems { get; set; } 




    }
}
