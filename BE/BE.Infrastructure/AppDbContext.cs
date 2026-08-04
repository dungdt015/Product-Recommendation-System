using Microsoft.EntityFrameworkCore;
using BE.Domain;

namespace BE.Infrastructure
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Cart> Carts { get; set; }
        public DbSet<CartItem> CartItems { get; set; }
        public DbSet<Order> Orders { get; set; }
        public DbSet<OrderItem> OrderItems { get; set; }
        public DbSet<OrderTracking> OrderTrackings { get; set; }
        public DbSet<Review> Reviews { get; set; }
        public DbSet<Wishlist> Wishlists { get; set; }
        public DbSet<UserInteraction> UserInteractions { get; set; }
        public DbSet<AiModelVersion> AiModelVersions { get; set; }
        public DbSet<CampaignProduct> CampaignProducts { get; set; }
        public DbSet<Coupon> Coupons { get; set; }
        public DbSet<FlashSaleCampaign> FlashSaleCampaigns { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // ==========================================
            // 1. CẤU HÌNH TABLE & COLUMN CHUNG 
            // ==========================================

            // Users
            modelBuilder.Entity<User>(entity =>
            {
                entity.ToTable("Users");
                entity.HasKey(e => e.UserId);
                entity.HasIndex(e => e.Email).IsUnique();
                entity.HasIndex(e => e.PhoneNumber).IsUnique();
                entity.Property(e => e.Role).HasDefaultValue("CUSTOMER");
                entity.Property(e => e.IsActive).HasDefaultValue(true);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("GETDATE()");
            });

            // Categories
            modelBuilder.Entity<Category>(entity =>
            {
                entity.ToTable("Categories");
                entity.HasKey(e => e.CategoryId);
                entity.HasIndex(e => e.Slug).IsUnique();
            });

            // Products
            modelBuilder.Entity<Product>(entity =>
            {
                entity.ToTable("Products");
                entity.HasKey(e => e.ProductId);
                entity.HasIndex(e => e.Sku).IsUnique();
                entity.Property(e => e.Price).HasColumnType("decimal(18,2)");
                // Đã sửa 0 thành 0m
                entity.Property(e => e.AverageRating).HasColumnType("decimal(3,2)").HasDefaultValue(0m);
                entity.Property(e => e.StockQuantity).HasDefaultValue(0);
                entity.Property(e => e.IsActive).HasDefaultValue(true);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("GETDATE()");
            });

            // Carts & CartItems
            modelBuilder.Entity<Cart>(entity =>
            {
                entity.ToTable("Carts");
                entity.HasKey(e => e.CartId);
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("GETDATE()");
            });

            modelBuilder.Entity<CartItem>(entity =>
            {
                entity.ToTable("Cart_Items");
                entity.HasKey(e => e.CartItemId);
                entity.Property(e => e.Quantity).HasDefaultValue(1);
                entity.Property(e => e.AddedAt).HasDefaultValueSql("GETDATE()");
            });

            // Orders, OrderItems & Tracking
            modelBuilder.Entity<Order>(entity =>
            {
                entity.ToTable("Orders");
                entity.HasKey(e => e.OrderId);
                entity.Property(e => e.Subtotal).HasColumnType("decimal(18,2)");
                // Đã sửa 0 thành 0m cho các cột decimal
                entity.Property(e => e.ShippingFee).HasColumnType("decimal(18,2)").HasDefaultValue(0m);
                entity.Property(e => e.TaxAmount).HasColumnType("decimal(18,2)").HasDefaultValue(0m);
                entity.Property(e => e.DiscountAmount).HasColumnType("decimal(18,2)").HasDefaultValue(0m);
                entity.Property(e => e.TotalAmount).HasColumnType("decimal(18,2)");
                entity.Property(e => e.Status).HasDefaultValue("PENDING");
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("GETDATE()");
            });

            modelBuilder.Entity<OrderItem>(entity =>
            {
                entity.ToTable("Order_Items");
                entity.HasKey(e => e.OrderItemId);
                entity.Property(e => e.PriceAtPurchase).HasColumnType("decimal(18,2)");
                entity.Property(e => e.IsAiRecommended).HasDefaultValue(false);
            });

            modelBuilder.Entity<OrderTracking>(entity =>
            {
                entity.ToTable("Order_Tracking");
                entity.HasKey(e => e.TrackingId);
                entity.Property(e => e.UpdatedAt).HasDefaultValueSql("GETDATE()");
            });

            // Wishlists & Reviews
            modelBuilder.Entity<Wishlist>(entity =>
            {
                entity.ToTable("Wishlists");
                entity.HasKey(e => e.WishlistId);
                entity.Property(e => e.AddedAt).HasDefaultValueSql("GETDATE()");
            });

            modelBuilder.Entity<Review>(entity =>
            {
                entity.ToTable("Reviews");
                entity.HasKey(e => e.ReviewId);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
            });

            // Coupons & Campaigns
            modelBuilder.Entity<Coupon>(entity =>
            {
                entity.ToTable("Coupons");
                entity.HasKey(e => e.CouponId);
                entity.HasIndex(e => e.Code).IsUnique();
                entity.Property(e => e.DiscountType).HasDefaultValue("FIXED");
                entity.Property(e => e.DiscountAmount).HasColumnType("decimal(18,2)");
                // Đã sửa 0 thành 0m
                entity.Property(e => e.MinSpend).HasColumnType("decimal(18,2)").HasDefaultValue(0m);
                entity.Property(e => e.UsedCount).HasDefaultValue(0);
                entity.Property(e => e.IsActive).HasDefaultValue(true);
            });

            modelBuilder.Entity<FlashSaleCampaign>(entity =>
            {
                entity.ToTable("Flash_Sale_Campaigns");
                entity.HasKey(e => e.CampaignId);
                entity.Property(e => e.IsActive).HasDefaultValue(true);
            });

            modelBuilder.Entity<CampaignProduct>(entity =>
            {
                entity.ToTable("Campaign_Products");
                entity.HasKey(e => e.Id);
                entity.Property(e => e.DiscountPrice).HasColumnType("decimal(18,2)");
                entity.Property(e => e.SoldQuantity).HasDefaultValue(0);
            });

            // AI Models & Interactions
            modelBuilder.Entity<AiModelVersion>(entity =>
            {
                entity.ToTable("AI_Model_Versions");
                entity.HasKey(e => e.ModelId);
                entity.Property(e => e.TrainingAccuracy).HasColumnType("decimal(5,4)");
                entity.Property(e => e.ValidationLoss).HasColumnType("decimal(5,4)");
                entity.Property(e => e.Status).HasDefaultValue("TESTING");
                entity.Property(e => e.TrainedAt).HasDefaultValueSql("GETDATE()");
            });

            modelBuilder.Entity<UserInteraction>(entity =>
            {
                entity.ToTable("User_Interactions");
                entity.HasKey(e => e.InteractionId);
                entity.Property(e => e.CreatedAt).HasDefaultValueSql("GETDATE()");
            });


            // ==========================================
            // 2. CẤU HÌNH RELATIONSHIPS (KHÓA NGOẠI)
            // ==========================================

            // Product -> Category
            modelBuilder.Entity<Product>()
                .HasOne(p => p.Category)
                .WithMany(c => c.Products)
                .HasForeignKey(p => p.CategoryId);

            // CartItem -> Cart & Product
            modelBuilder.Entity<CartItem>()
                .HasOne(ci => ci.Cart)
                .WithMany(c => c.CartItems)
                .HasForeignKey(ci => ci.CartId);

            modelBuilder.Entity<CartItem>()
                .HasOne(ci => ci.Product)
                .WithMany()
                .HasForeignKey(ci => ci.ProductId);

            // OrderItem -> Order & Product
            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Order)
                .WithMany(o => o.OrderItems)
                .HasForeignKey(oi => oi.OrderId);

            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Product)
                .WithMany()
                .HasForeignKey(oi => oi.ProductId);

            // OrderTracking -> Order
            modelBuilder.Entity<OrderTracking>()
                .HasOne(ot => ot.Order)
                .WithMany(o => o.OrderTrackings)
                .HasForeignKey(ot => ot.OrderId);

            // Wishlist -> User & Product
            modelBuilder.Entity<Wishlist>()
                .HasOne(w => w.User)
                .WithMany()
                .HasForeignKey(w => w.UserId);

            modelBuilder.Entity<Wishlist>()
                .HasOne(w => w.Product)
                .WithMany()
                .HasForeignKey(w => w.ProductId);

            // Review -> User & Product
            modelBuilder.Entity<Review>()
                .HasOne(r => r.User)
                .WithMany()
                .HasForeignKey(r => r.UserId);

            modelBuilder.Entity<Review>()
                .HasOne(r => r.Product)
                .WithMany()
                .HasForeignKey(r => r.ProductId);

            // CampaignProduct -> Campaign & Product
            modelBuilder.Entity<CampaignProduct>()
                .HasOne(cp => cp.Campaign)
                .WithMany(c => c.CampaignProducts)
                .HasForeignKey(cp => cp.CampaignId);

            modelBuilder.Entity<CampaignProduct>()
                .HasOne(cp => cp.Product)
                .WithMany()
                .HasForeignKey(cp => cp.ProductId);

            // AI Models -> User (Author)
            modelBuilder.Entity<AiModelVersion>()
                .HasOne(ai => ai.Author)
                .WithMany()
                .HasForeignKey(ai => ai.AuthorId);

            // UserInteraction -> User, Product, AiModelVersion
            modelBuilder.Entity<UserInteraction>()
                .HasOne(ui => ui.User)
                .WithMany()
                .HasForeignKey(ui => ui.UserId);

            modelBuilder.Entity<UserInteraction>()
                .HasOne(ui => ui.Product)
                .WithMany()
                .HasForeignKey(ui => ui.ProductId);

            modelBuilder.Entity<UserInteraction>()
                .HasOne(ui => ui.Model)
                .WithMany()
                .HasForeignKey(ui => ui.ModelId);

            // OrderItem -> AiModelVersion
            modelBuilder.Entity<OrderItem>()
                .HasOne(oi => oi.Model)
                .WithMany()
                .HasForeignKey(oi => oi.ModelId);
        }
    }
}