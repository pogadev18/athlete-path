# Athlete Media Bug Fixing Plan

## Overview
This document outlines the bugs identified in the athlete media management implementation and provides a detailed plan for fixing them while maintaining code simplicity and minimal changes.

## Identified Bugs

### 1. Gallery Not Displaying Actual Media
**Problem**: The media gallery shows mock content instead of actual uploaded photos and videos from Cloudflare R2.

**Root Cause**: 
- The `MediaGrid` component uses incorrect API URLs: `/api/media/${viewingMedia.mediaId}`
- The actual API route requires the full filename with extension: `/api/media/[filename]`
- The `mediaId` alone is insufficient - we need `mediaId.extension`

**Current Implementation**:
```typescript
// media-grid.tsx line 225 & 236
src={`/api/media/${viewingMedia.mediaId}`}

// media-grid.tsx line 51
<img src={`/api/media/${item.mediaId}`} />
```

### 2. Drag and Drop Reordering Not Working
**Problem**: The drag handle UI exists but drag-and-drop functionality is not implemented.

**Root Cause**:
- No drag-and-drop library integrated
- `onReorder` callback defined but never triggered
- No event handlers for drag operations
- `reorderMediaAction` exists but is never called from the UI

**Current State**:
- Visual drag handle icon present (line 127 in media-grid.tsx)
- `orderIndex` field exists in database
- Server action for reordering exists but unused

### 3. NULL Values for Media Metadata
**Problem**: Database shows NULL for width, height, duration_seconds, and thumbnail_id.

**Root Cause**:
- Client-side extracts metadata correctly (getImageDimensions, getVideoDuration)
- Metadata is NOT transmitted to server in FormData
- Server action explicitly sets these fields to `undefined`

**Current Flow**:
1. Client: Extracts metadata → stores in `filesWithMetadata` array
2. Client: Creates FormData with only File objects
3. Server: Receives FormData without metadata
4. Server: Sets metadata fields to `undefined` → stored as NULL in database

### 4. Media ID and Extension Handling Issues
**Problem**: Inconsistent handling of media IDs and file extensions across the system.

**Issues**:
- `uploadMediaFile` generates a new UUID instead of using the provided mediaId
- Extension extraction happens in multiple places with different logic
- Path construction is inconsistent

## Fix Implementation Plan

### Phase 1: Fix Metadata Capture and Storage (Priority: CRITICAL)
**Time Estimate**: 1 hour

#### Step 1.1: Modify FormData to Include Metadata
```typescript
// In MediaUploadZone handleUpload function
const formData = new FormData();
filesWithMetadata.forEach((fileData, index) => {
  formData.append(`file-${index}`, fileData.file);
  formData.append(`metadata-${index}`, JSON.stringify({
    width: fileData.width,
    height: fileData.height,
    duration: fileData.duration,
    mediaType: fileData.mediaType
  }));
});
```

#### Step 1.2: Update Server Action to Extract Metadata
```typescript
// In uploadMediaAction
const metadata = formData.get(`metadata-${index}`);
const parsedMetadata = metadata ? JSON.parse(metadata.toString()) : {};

// Use parsed metadata instead of undefined
width: parsedMetadata.width,
height: parsedMetadata.height,
durationSeconds: parsedMetadata.duration,
```

#### Step 1.3: Fix uploadMediaFile to Use Provided Media ID
```typescript
// In media-upload.ts
export async function uploadMediaFile(
  file: File,
  userId: number,
  type: "photo" | "video",
  mediaId: string // Use this instead of generating new one
) {
  const extension = getFileExtension(file.name);
  const fileName = `${mediaId}.${extension}`;
  // ... rest of upload logic
}
```

### Phase 2: Fix Media Display URLs (Priority: HIGH)
**Time Estimate**: 30 minutes

#### Step 2.1: Update MediaGrid Image URLs
```typescript
// Extract extension from originalFilename
const getMediaUrl = (item: AthleteMedia) => {
  const extension = item.originalFilename?.split('.').pop() || '';
  return `/api/media/${item.mediaId}.${extension}`;
};

// Use in img tags
<img src={getMediaUrl(item)} />
```

#### Step 2.2: Update Lightbox URLs
```typescript
// Same approach for lightbox viewer
src={getMediaUrl(viewingMedia)}
```

### Phase 3: Implement Drag and Drop Reordering (Priority: MEDIUM)
**Time Estimate**: 1.5 hours

#### Step 3.1: Install Required Package
```bash
npm install @dnd-kit/sortable @dnd-kit/core
```

#### Step 3.2: Implement Sortable Grid
```typescript
// Wrap MediaGrid with DndContext and SortableContext
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';

// Add drag end handler
const handleDragEnd = (event: DragEndEvent) => {
  const { active, over } = event;
  if (active.id !== over.id) {
    // Reorder items and call onReorder
  }
};
```

#### Step 3.3: Make Grid Items Sortable
```typescript
// Wrap each grid item with useSortable hook
import { useSortable } from '@dnd-kit/sortable';

// Add drag attributes to grid items
const { attributes, listeners, setNodeRef, transform } = useSortable({ id: item.id });
```

### Phase 4: Code Quality Improvements (Priority: LOW)
**Time Estimate**: 30 minutes

#### Step 4.1: Centralize Extension Handling
```typescript
// Create utility function in media-utils.ts
export function parseMediaFilename(filename: string) {
  const lastDotIndex = filename.lastIndexOf('.');
  return {
    name: filename.substring(0, lastDotIndex),
    extension: filename.substring(lastDotIndex + 1)
  };
}
```

#### Step 4.2: Consistent Media URL Generation
```typescript
// Add to media-utils.ts
export function getMediaUrl(mediaId: string, originalFilename: string) {
  const { extension } = parseMediaFilename(originalFilename);
  return `/api/media/${mediaId}.${extension}`;
}
```

## Additional Improvements

### 1. Video Thumbnail Generation
Currently not implemented. Consider adding:
- Server-side thumbnail generation using ffmpeg
- Store thumbnail as separate file in R2
- Display thumbnail in grid, full video in lightbox

### 2. Loading States
Add skeleton loaders while media is being fetched from R2.

### 3. Error Recovery
Implement retry mechanism for failed media loads.

### 4. Performance Optimization
- Lazy load images using Intersection Observer
- Implement image optimization (different sizes for grid vs lightbox)
- Add caching headers to media API responses

## Testing Plan

### Manual Testing
1. Upload photo and verify dimensions are stored
2. Upload video and verify duration is stored
3. Verify uploaded media displays in gallery
4. Test drag and drop reordering
5. Verify reordered items persist after refresh

### Automated Testing
1. Unit tests for metadata extraction functions
2. Integration tests for upload flow with metadata
3. E2E tests for drag and drop functionality

## Implementation Order

1. **Fix metadata capture** (Phase 1) - Most critical, enables proper functionality
2. **Fix media display** (Phase 2) - Users can see their uploads
3. **Implement drag-drop** (Phase 3) - Improves user experience
4. **Code improvements** (Phase 4) - Technical debt reduction

## Success Criteria

- [ ] Uploaded photos show width and height in database
- [ ] Uploaded videos show duration in database
- [ ] Gallery displays actual uploaded media from R2
- [ ] Users can reorder media via drag and drop
- [ ] Reordered media maintains new order after refresh
- [ ] All changes maintain code simplicity
- [ ] No breaking changes to existing functionality

## Risk Mitigation

1. **Backward Compatibility**: Ensure existing media without metadata still displays
2. **Migration**: Consider script to backfill metadata for existing media
3. **Performance**: Monitor impact of metadata extraction on upload performance
4. **Browser Support**: Ensure drag-drop works across all target browsers

## Timeline

Total estimated time: 3.5 - 4 hours
- Can be completed in a single focused session
- Each phase can be tested independently
- Phases can be deployed incrementally