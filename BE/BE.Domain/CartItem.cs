using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class CartItem
    {

        [Key]
        [Column("cart_item_id")]
        public int CartItemId { get; set; }


        [Column(("cart_id"))]
        public int? CartId { get; set; }


        [ForeignKey("CartId")]
        public virtual Cart Cart { get; set; }

        [Column("product_id")]
        public int? ProductId { get; set; }


        [ForeignKey("ProductId")]
        public virtual Product Product { get; set; }

        [Column("quantity")]
        public int? Quantity { get; set; } = 1;

        public DateTime? AddedAt { get; set; } = DateTime.UtcNow;
        [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
        [Column("updated_at")]
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    }
}
