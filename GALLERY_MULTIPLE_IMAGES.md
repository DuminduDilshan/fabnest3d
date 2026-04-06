# Gallery Multiple Images Feature

## Overview
The gallery management system now supports adding multiple images for a single project. This enhancement allows administrators to showcase projects from different angles and perspectives.

## Features Implemented

### 1. **Admin Panel (admin.html)**
- ✅ Upload multiple images at once using the file input
- ✅ Preview all selected images before saving
- ✅ Remove individual images from the preview
- ✅ Image counter showing the number of selected images
- ✅ Visual grid layout for multiple image previews
- ✅ Image carousel in the gallery items list with navigation arrows
- ✅ Dots indicator showing current image position

### 2. **Backend API (server.js)**
- ✅ Updated `/api/gallery` POST endpoint to accept array of images
- ✅ Backward compatibility with single image format
- ✅ Stores multiple images in database
- ✅ Returns `image_count` field for each gallery item

### 3. **Public Gallery (gallery.html & main.js)**
- ✅ Display image count badge on gallery items with multiple images
- ✅ Interactive image carousel in modal view
- ✅ Navigation arrows to browse through images
- ✅ Dots indicator for image position
- ✅ Responsive design for all screen sizes

## How to Use

### Adding Multiple Images (Admin)
1. Log in to the admin panel at http://localhost:3000/admin.html
2. Navigate to the "Gallery" tab
3. Click "Add New Item"
4. Click on the image upload area
5. Select **multiple images** from your file system (Ctrl+Click or Cmd+Click)
6. Preview all selected images
7. Remove any unwanted images by clicking the ✕ button
8. Fill in the project details (title, description, category, etc.)
9. Click "Save Item"

### Viewing Multiple Images (Public)
1. Visit the gallery page at http://localhost:3000/gallery.html
2. Gallery items with multiple images show a photo count badge (e.g., "📷 3 photos")
3. Click on any gallery item to open the modal
4. Use the arrow buttons (‹ ›) to navigate between images
5. Watch the dot indicators to see which image you're viewing

## Technical Details

### Data Structure
```json
{
  "id": 1234567890,
  "title": "Project Name",
  "description": "Project description",
  "images": [
    "data:image/png;base64,...",
    "data:image/jpeg;base64,...",
    "data:image/png;base64,..."
  ],
  "image_url": "data:image/png;base64,...", // First image (backward compatibility)
  "category": "art",
  "material": "PLA",
  "print_time": "2 hours",
  "image_count": 3,
  "created_at": "2025-10-22T..."
}
```

### Backward Compatibility
- Old gallery items with single `image_url` field still work
- System automatically converts single images to array format
- No data migration required

## File Size Limits
- Maximum file size per image: **10MB**
- Supported formats: PNG, JPG, GIF
- Multiple files can be uploaded simultaneously

## Browser Support
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Future Enhancements
- [ ] Drag and drop for image reordering
- [ ] Image compression before upload
- [ ] Bulk image upload with ZIP files
- [ ] Image editing tools (crop, rotate, filters)
- [ ] Video support for project showcases
