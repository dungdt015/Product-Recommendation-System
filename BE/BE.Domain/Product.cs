using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class Product
    {

        [Key]
        [Column("product_id")]
        public int ProductId { get; set; }


        [Column("category_id")]
        public int CategoryId { get; set; }



        [ForeignKey("CategoryId")]
        public virtual Category Category { get; set; }
        
        [Required]
        [StringLength(100)]
        [Column("sku")]
        public string Sku { get; set; }


        [Required]
        [StringLength(100)]
        [Column("name")]
        public string Name { get; set; }


                [Column("description")]
        public string Description { get; set; }


        [Required]
        [Column("price", TypeName = "decimal(18,2)")]
        
        public decimal Price { get; set; }


        [Column("stock_quantity")]
        public int? StockQuantity { get; set; } = 0;
        
        [Column("average_rating", TypeName = "decimal(3,2)")]
        public decimal? AverageRating { get; set; } = 0;


        [StringLength(255)]
        [Column("image_url")]
        public string ImageUrl { get; set; }


        [Column("is_active")]
        public bool? IsActive { get; set; } = true;


        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("created_at")]
        public DateTime? CreatedAt { get; set; } = DateTime.UtcNow;


        [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; }= DateTime.UtcNow; 
    }
}
