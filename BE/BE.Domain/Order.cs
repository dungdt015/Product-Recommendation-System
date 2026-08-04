using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class Order
    {
        [Key]
        [Column("order_id")]
        public int OrderId { get; set; }

        [Column("user_id")]
        public int? UserId { get; set; }

        [ForeignKey("UserId")]
        public virtual User User { get; set; }

        [Column("coupon_id")]
        public int? CouponId { get; set; }

        [ForeignKey("CouponId")]
        public virtual Coupon Coupon { get; set; }

        [Required]
        [Column("subtotal", TypeName = "decimal(18,2)")]
        public decimal Subtotal { get; set; }

        [Column("shipping_fee", TypeName = "decimal(18,2)")]
        public decimal? ShippingFee { get; set; } = 0;

        [Column("tax_amount", TypeName = "decimal(18,2)")]
        public decimal? TaxAmount { get; set; } = 0;

        [Column("discount_amount", TypeName = "decimal(18,2)")]
        public decimal? DiscountAmount { get; set; } = 0;

        [Required]
        [Column("total_amount", TypeName = "decimal(18,2)")]
        public decimal TotalAmount { get; set; }

        [Required]
        [StringLength(500)]
        [Column("shipping_address")]
        public string ShippingAddress { get; set; }

        [Required]
        [StringLength(50)]
        [Column("payment_method")]
        public string PaymentMethod { get; set; }

        [StringLength(50)]
        [Column("status")]
        public string Status { get; set; } = "PENDING";

        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("created_at")]
        public DateTime? CreatedAt { get; set; } = DateTime.Now;

        [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; } = DateTime.Now;

        public virtual ICollection<OrderItem> OrderItems { get; set; }
        public virtual ICollection<OrderTracking> OrderTrackings { get; set; }

    }
}
