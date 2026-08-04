using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class OrderItem
    {
        [Key]
        [Column("order_item_id")]
        public int OrderItemId { get; set; }

        [Column("order_id")]
        public int? OrderId { get; set; }

        [ForeignKey("OrderId")]
        public virtual Order Order { get; set; }

        [Column("product_id")]
        public int? ProductId { get; set; }

        [ForeignKey("ProductId")]
        public virtual Product Product { get; set; }

        [Required]
        [Column("quantity")]
        public int Quantity { get; set; }

        [Required]
        [Column("price_at_purchase", TypeName = "decimal(18,2)")]
        public decimal PriceAtPurchase { get; set; }

        [Column("is_ai_recommended")]
        public bool? IsAiRecommended { get; set; } = false;

        [Column("model_id")]
        public int? ModelId { get; set; }

        [ForeignKey("ModelId")]
        public virtual AiModelVersion Model { get; set; }



    }
}
