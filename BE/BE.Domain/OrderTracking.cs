using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class OrderTracking
    {

        [Key]
        [Column("tracking_id")]
        public int TrackingId { get; set; }

        [Column("order_id")]
        public int? OrderId { get; set; }

        [ForeignKey("OrderId")]
        public virtual Order Order { get; set; }

        [Required]
        [StringLength(50)]
        [Column("status_node")]
        public string StatusNode { get; set; }

        [StringLength(255)]
        [Column("description")]
        public string Description { get; set; }

        [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
        [Column("updated_at")]
        public DateTime? UpdatedAt { get; set; } = DateTime.Now;

    }
}
