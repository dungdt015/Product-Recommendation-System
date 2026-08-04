using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
   public class Coupon
    {
        [Key]
        [Column("coupon_id")]
        public int CouponId { get; set; }

        [Required]
        [StringLength(50)]
        [Column("code")]
        public string Code { get; set; }

        [StringLength(20)]
        [Column("discount_type")]
        public string DiscountType { get; set; } = "FIXED";

        [Required]
        [Column("discount_amount", TypeName = "decimal(18,2)")]
        public decimal DiscountAmount { get; set; }

        [Column("min_spend", TypeName = "decimal(18,2)")]
        public decimal? MinSpend { get; set; } = 0;

        [Column("usage_limit")]
        public int? UsageLimit { get; set; }

        [Column("used_count")]
        public int? UsedCount { get; set; } = 0;

        [Required]
        [Column("expiration_date")]
        public DateTime ExpirationDate { get; set; }

        [Column("is_active")]
        public bool? IsActive { get; set; } = true;
    }
}
