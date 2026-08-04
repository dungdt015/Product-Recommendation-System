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
    public class AiModelVersion
    {
        [Key]
        [Column("model_id")]
        public int ModelId { get; set; }

        [Required]
        [StringLength(50)]
        [Column("version_name")]
        public string VersionName { get; set; }

        [Column("author_id")]
        public int? AuthorId { get; set; }

        [ForeignKey("AuthorId")]
        public virtual User Author { get; set; }

        [StringLength(100)]
        [Column("algorithm_used")]
        public string AlgorithmUsed { get; set; }

        [Column("hyperparameters")]
        public string Hyperparameters { get; set; }

        [Column("training_accuracy", TypeName = "decimal(5,4)")]
        public decimal? TrainingAccuracy { get; set; }

        [Column("validation_loss", TypeName = "decimal(5,4)")]
        public decimal? ValidationLoss { get; set; }

        [Column("data_processed_count")]
        public int? DataProcessedCount { get; set; }

        [StringLength(50)]
        [Column("status")]
        public string Status { get; set; } = "TESTING";

        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        [Column("trained_at")]
        public DateTime? TrainedAt { get; set; } = DateTime.Now;
    }
}
