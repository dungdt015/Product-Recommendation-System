using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BE.Domain
{
    public class UserInteraction
    {

        [Key]
        [Column("interaction_id")]
        public long InteractionId { get; set; }

        [Column("user_id")]
        public int? UserId { get; set; }

        [ForeignKey("UserId")]
        public virtual User User { get; set; }

        [StringLength(100)]
        [Column("session_id")]
        public string SessionId { get; set; }

        [Column("product_id")]
        public int? ProductId { get; set; }

        [ForeignKey("ProductId")]
        public virtual Product Product { get; set; }

        [Required]
        [StringLength(50)]
        [Column("action_type")]
        public string ActionType { get; set; }

        [StringLength(100)]
        [Column("context")]
        public string Context { get; set; }

        [Column("model_id")]
        public int? ModelId { get; set; }

        [ForeignKey("ModelId")]
        public virtual AiModelVersion Model { get; set; }

        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("created_at")]
        public DateTime? CreatedAt { get; set; } = DateTime.Now;
    }
}
