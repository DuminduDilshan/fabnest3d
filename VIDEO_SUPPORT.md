# Video Support in Gallery

## Overview
The gallery now supports uploading and displaying short videos alongside images. This allows you to showcase 3D printing processes, product demonstrations, and project walkthroughs.

## Supported Video Formats
- **MP4** (.mp4)
- **WebM** (.webm)

## File Size Limits
- **Images**: 10MB per file
- **Videos**: 50MB per file

## Features

### Admin Panel
- ✅ Upload multiple videos and images together
- ✅ Video preview thumbnails with play icon
- ✅ Remove individual videos from upload queue
- ✅ Video playback controls in carousel
- ✅ Mixed media carousel (images + videos)
- ✅ Visual indicators for video content (🎬 icon)

### Public Gallery
- ✅ Video thumbnails with play button overlay
- ✅ Full video playback in modal view
- ✅ Video controls (play, pause, volume, fullscreen)
- ✅ Mixed media carousel support
- ✅ Video badge on gallery items with video content

## How to Upload Videos

### Step 1: Access Admin Panel
1. Navigate to http://localhost:3000/admin.html
2. Login with admin credentials
3. Go to the "Gallery" tab

### Step 2: Upload Media
1. Click "Add New Item"
2. Click the upload area
3. Select videos (MP4 or WebM) and/or images
4. You can select multiple files at once (Ctrl+Click or Cmd+Click)

### Step 3: Preview & Review
- Videos show with a play icon (▶️) overlay
- Click on video thumbnails to preview
- Remove unwanted videos by clicking the ✕ button

### Step 4: Add Details & Save
1. Fill in project title and description
2. Select category and material
3. Add print time (optional)
4. Click "Save Item"

## Video Best Practices

### Recording Tips
- Keep videos short (10-30 seconds recommended)
- Use good lighting
- Stabilize your camera
- Focus on key details

### File Optimization
- Compress videos before upload
- Use H.264 codec for MP4
- Recommended resolution: 720p or 1080p
- Frame rate: 24-30 fps

### Content Ideas
- Time-lapse of printing process
- 360° product rotation
- Before/after comparisons
- Assembly demonstrations
- Size comparisons with common objects
- Detail close-ups
- Color/finish showcases

## Technical Details

### Data Structure
```json
{
  "id": 1234567890,
  "title": "Project Name",
  "images": [
    "data:image/jpeg;base64,...",
    "data:video/mp4;base64,...",
    "data:image/png;base64,..."
  ],
  "media_types": ["image", "video", "image"],
  "has_video": true,
  "category": "art",
  "material": "PLA",
  "image_count": 3
}
```

### Browser Compatibility
- Chrome/Edge: ✅ Full support (MP4, WebM)
- Firefox: ✅ Full support (MP4, WebM)
- Safari: ✅ MP4 support (WebM limited)
- Mobile: ✅ Responsive with native controls

## Video Display Features

### Gallery Grid
- Video thumbnails show first frame
- Play icon overlay indicates video content
- Mixed media count badge (🎬 3 media)
- Hover to reveal video controls (optional)

### Modal View
- Full video player with controls
- Play/Pause button
- Volume control
- Fullscreen option
- Progress bar
- Picture-in-picture support (browser dependent)

### Carousel Navigation
- Videos can be mixed with images
- Navigation arrows work with both types
- Dot indicators show position
- Videos auto-pause when navigating away

## Performance Considerations

### Loading
- Videos are lazy-loaded
- Base64 encoding for storage
- Consider external hosting for very large videos

### Storage
- Videos stored in database.json
- File size impacts database size
- Consider cleanup of old projects

### Playback
- Videos are muted by default
- Click to unmute and play
- Controls appear on hover/tap

## Troubleshooting

### Video Won't Upload
- Check file size (max 50MB)
- Verify format (MP4 or WebM only)
- Ensure stable internet connection
- Try compressing the video

### Video Won't Play
- Check browser compatibility
- Try different video format
- Clear browser cache
- Update your browser

### Poor Performance
- Reduce video resolution
- Compress video file size
- Limit number of videos per project
- Consider shorter video duration

## Future Enhancements
- [ ] Cloud storage integration (AWS S3, Cloudinary)
- [ ] Automatic video compression
- [ ] Video thumbnail generation
- [ ] Multiple quality options
- [ ] Video trimming tool
- [ ] Subtitle support
- [ ] YouTube/Vimeo embedding option
