using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class CampaignProduct
    {
        [Key]
        [Column("id")]
        public int Id { get; set; }

        [Column("campaign_id")]
        public int? CampaignId { get; set; }

        [ForeignKey("CampaignId")]
        public virtual FlashSaleCampaign Campaign { get; set; }

        [Column("product_id")]
        public int? ProductId { get; set; }

        [ForeignKey("ProductId")]
        public virtual Product Product { get; set; }

        [Required]
        [Column("discount_price", TypeName = "decimal(18,2)")]
        public decimal DiscountPrice { get; set; }

        [Required]
        [Column("stock_limit")]
        public int StockLimit { get; set; }

        [Column("sold_quantity")]
        public int? SoldQuantity { get; set; } = 0;


    }
}
