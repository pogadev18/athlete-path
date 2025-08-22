# Media Management System

## Overview

The AthletePath media system allows athletes to upload and manage photos and videos to showcase their athletic journey. The system uses Cloudflare R2 for cloud storage and maintains references in the PostgreSQL database.

### Key Features
- **Upload Limits**: 3 photos (max 10MB each) and 1 video (max 30MB)
- **Supported Formats**: 
  - Photos: JPG, JPEG, PNG, WEBP
  - Videos: MP4, MOV
- **Video Thumbnails**: Automatically generated client-side
- **Drag-and-Drop Reordering**: Visual organization of media
- **Public Display**: Approved athletes' media is publicly accessible

## Architecture

### Database Schema

The `ap_athlete_media` table stores media metadata:

```sql
CREATE TABLE ap_athlete_media (
  id SERIAL PRIMARY KEY,
  userId INTEGER NOT NULL REFERENCES ap_user(id) ON DELETE CASCADE,
  type media_type NOT NULL, -- 'photo' or 'video'
  media_id TEXT NOT NULL UNIQUE,
  original_filename TEXT,
  file_size_bytes INTEGER,
  width INTEGER,
  height INTEGER,
  duration_seconds INTEGER, -- for videos only
  thumbnail_id TEXT, -- for video thumbnails
  order_index INTEGER DEFAULT 0,
  upload_status upload_status DEFAULT 'uploading', -- 'uploading', 'processing', 'completed', 'failed'
  error_message TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);
```

### File Storage Structure

Files are stored in Cloudflare R2 with the following path structure:
```
users/{userId}/media/photos/{mediaId}.{extension}
users/{userId}/media/videos/{mediaId}.{extension}
users/{userId}/media/photos/{thumbnailId}.jpg  // Video thumbnails stored as photos
```

### Media URLs

Two access methods are available:

1. **Direct Asset URLs** (for approved athletes):
   ```
   https://assets.athletepath.pro/users/{userId}/media/{folder}/{mediaId}.{extension}
   ```

2. **API Route** (authenticated access):
   ```
   /api/media/{mediaId}
   ```

## Upload Process

### 1. Client-Side Preparation

The upload process begins in the athlete dashboard at `/dashboard/athlete/media`:

- **File Selection**: Multiple files can be selected via file input or drag-and-drop
- **Metadata Extraction**: 
  - Photos: Dimensions are extracted using Image API
  - Videos: Duration and thumbnail are extracted using video element
- **Preview Generation**: Instant previews for user feedback

### 2. Server-Side Processing

The `uploadMediaAction` handles the upload:

1. **Authentication**: Verifies user is an athlete
2. **Rate Limiting**: Maximum 5 uploads per minute
3. **Validation**:
   - File type checking
   - Size limits enforcement
   - Upload limit verification
4. **Database Entry**: Creates record with `uploading` status
5. **R2 Upload**: Streams file to Cloudflare R2
6. **Status Update**: Marks as `completed` on success

### 3. Error Handling

- Failed uploads are marked with `failed` status
- Error messages are stored for user feedback
- Partial upload batches are supported

## Media Management

### Upload Limits

Enforced at multiple levels:
- **Database**: Count queries before allowing new uploads
- **UI**: Disabled upload when limits reached
- **Server**: Double-checked during upload process

Current limits:
- Photos: 3 maximum
- Videos: 1 maximum

### Reordering

- Drag-and-drop interface using react-sortable-hoc
- Updates `order_index` field in database
- Preserves order for display

### Deletion

- **Complete deletion process implemented** (as of January 2025)
- Files are automatically removed from R2 storage when deleted from dashboard
- Database records are deleted after file cleanup
- Updates completion percentage for profile completion tracking
- Graceful error handling: if R2 deletion fails, database deletion continues to prevent orphaned records
- Deletion includes both main media files and video thumbnails

## Display and Retrieval

### Public Athlete Profiles

Approved athletes' media is displayed on:
- `/athletes/[id]` - Athlete profile page
- `/athletes/[id]/campaigns/[campaignId]` - Campaign pages

Uses `AthleteMediaGallery` component with direct asset URLs.

### Authenticated Access

The `/api/media/[mediaId]/route.ts` endpoint:
1. Checks if media belongs to approved athlete (public access)
2. Otherwise requires authentication and ownership
3. Generates signed R2 URL
4. Streams content with proper headers

### Gallery Components

- `MediaGallery`: Responsive grid layout
- `MediaCarousel`: Swipeable mobile experience
- Lightbox for full-screen viewing
- Video player with custom controls

## Security Considerations

### Authentication
- Upload requires athlete role
- Private media requires ownership
- Public access for approved athletes only

### Rate Limiting
- Upload: 5 files per minute per user
- API access: Standard application limits

### Validation
- Client-side: File type and size checks
- Server-side: Re-validation before storage
- Content-Type verification

## Technical Implementation

### Key Files

**Data Access Layer**:
- `/src/data-access/media.ts` - Database operations
- `/src/use-cases/media.ts` - Business logic

**Upload Utilities**:
- `/src/lib/media-upload.ts` - Upload helpers and deletion functions
- `/src/lib/files.ts` - R2 integration (upload and delete operations)

**UI Components**:
- `/src/app/dashboard/athlete/media/` - Upload interface
- `/src/app/athletes/[id]/components/athlete-media-gallery.tsx` - Display gallery

**API Routes**:
- `/src/app/api/media/[mediaId]/route.ts` - Media serving
- `/src/app/api/thumbnail/[thumbnailId]/route.ts` - Thumbnail serving

### Environment Configuration

Required environment variables:
```
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_ACCESS_KEY_ID=your_access_key
CLOUDFLARE_SECRET_ACCESS_KEY=your_secret_key
CLOUDFLARE_BUCKET_NAME=your_bucket_name
```

## Current Limitations

1. **Limited Formats**: Only basic image and video formats
2. **No Compression**: Files stored as uploaded
3. **Manual Thumbnails**: Video thumbnails generated client-side
4. **No Bulk Operations**: Individual file processing only

## Usage Examples

### Uploading Media
```typescript
// Client-side FormData preparation
const formData = new FormData()
formData.append('file-0', file)
formData.append('metadata-0', JSON.stringify({
  width: 1920,
  height: 1080,
  mediaType: 'photo'
}))

// Server action
const result = await uploadMediaAction(formData)
```

### Retrieving Media
```typescript
// Direct URL for approved athletes
const mediaUrl = `https://assets.athletepath.pro/users/${userId}/media/photos/${mediaId}.jpg`

// API route for authenticated access
const response = await fetch(`/api/media/${mediaId}`)
```

### Media Gallery Display
```tsx
<AthleteMediaGallery 
  media={athleteMedia} 
  athleteId={athlete.id}
  className="mt-6" 
/>
```

### Deleting Media
```typescript
// The deleteMediaAction automatically handles R2 cleanup
const result = await deleteMediaAction({ mediaId })

// Process flow:
// 1. Fetches media record from database
// 2. Deletes main file from R2
// 3. Deletes thumbnail from R2 (if video)
// 4. Removes database record
// 5. Returns success status
```

## Future Considerations

When planning improvements, consider:

1. **Storage Optimization**:
   - Image compression and resizing
   - Multiple resolution variants
   - WebP conversion for browsers that support it

2. **Enhanced Features**:
   - Bulk upload with progress tracking
   - Video processing and optimization
   - AI-powered image tagging
   - Caption and description support

3. **Performance**:
   - CDN integration for faster delivery
   - Lazy loading strategies
   - Efficient thumbnail generation

4. **Management**:
   - Admin moderation tools
   - Usage analytics and reporting

5. **User Experience**:
   - Mobile-optimized upload interface
   - Advanced editing capabilities
   - Social media integration