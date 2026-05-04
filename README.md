# Osisi Blog

A blog backend built with **Convex**, designed to explore using the **AWS SDK** as an adapter for **Cloudflare R2** object storage.

## Architecture

The system is built around a separation of concerns:

### 1. Convex (Application Layer)
- **Handles:**
    - Mutations (DB writes)
    - Queries (data fetching)
    - Scheduling (delayed publishing)
- **Stores:**
    - Post metadata (title, slug, status, timestamps)

### 2. Cloudflare R2 (Storage Layer)
- **Stores:**
    - Markdown blog content
- **Accessed using:**
    - AWS SDK (`@aws-sdk/client-s3`)

### 3. AWS SDK (Adapter Layer)
- Used as a compatibility layer to interact with **R2**.
- Enables standard **S3** operations like:
    - `PutObjectCommand`
    - `DeleteObjectCommand`
