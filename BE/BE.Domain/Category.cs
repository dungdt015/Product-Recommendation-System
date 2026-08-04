using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class Category
    {
        [Key]
        [Column("category_id")]

        public int CategoryId { get; set; }

        [Required]
        [StringLength(100)]
        [Column("name")]
        public string Name { get; set; }


        [Required]
        [StringLength(100)]
        [Column("slug")]
        public string Slug { get; set; }
       
        public virtual ICollection<Product> Products { get; set; }
    }
}
