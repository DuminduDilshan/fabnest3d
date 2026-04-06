# Quotation Management System - FABNEST 3D

## Overview
The admin panel now includes a complete quotation management system that allows you to create, save, view, and convert quotations to orders.

## New Features

### 1. **Quotations Tab**
A new dedicated tab in the admin panel for managing all saved quotations.

**Features:**
- View all saved quotations in a table
- See quotation ID, date, number of items, total amount, and status
- Quick actions: View details, Convert to order
- Refresh button to reload the list

### 2. **Quotation Creator (in Price Calculator Tab)**
- Create detailed quotations with multiple items
- Button to "View All Quotations" - quick navigation to quotations tab
- Auto-clear after saving
- Success notification with link to quotations tab

### 3. **Quotation Detail Modal**
When viewing a quotation, you can see:
- Quotation ID and date
- Current status (pending, accepted, rejected, converted)
- Complete list of items with specifications
- Total project price
- Three action buttons:
  - **Convert to Order**: Converts quotation to an order
  - **Print**: Generates printable quotation
  - **Delete**: Removes the quotation

### 4. **Quotation Status System**
Each quotation has a status:
- **Pending** (Yellow) - Awaiting customer response
- **Accepted** (Green) - Customer approved
- **Rejected** (Red) - Customer declined
- **Converted** (Blue) - Successfully converted to order

## How to Use

### Creating a Quotation:
1. Go to **Price Calculator** tab
2. Add machine and material profiles (if not already done)
3. Click **+ Add Item** in the Quotation Creator section
4. Fill in item details:
   - Item name
   - Select machine profile
   - Select material profile
   - Enter weight, print time, quantity
5. Click **Calculate & Add to Quotation**
6. Repeat for additional items
7. Click **Save Quotation**
8. Quotation is saved with status "pending"

### Viewing Quotations:
1. Go to **Quotations** tab
2. See all saved quotations in the table
3. Click **View** to see full details
4. Modal opens with complete quotation information

### Converting Quotation to Order:
1. Open a quotation in detail view
2. Click **Convert to Order** button
3. Confirm the conversion
4. Quotation status changes to "converted"
5. New order is created (stored in localStorage)
6. Cannot convert same quotation twice

### Printing Quotations:
1. Open quotation detail view
2. Click **Print** button
3. Professional print-ready format opens in new window
4. Includes:
   - Company name (FABNEST 3D)
   - Quotation ID and date
   - Status
   - Item table (clean format, no technical details)
   - Total project price

### Deleting Quotations:
1. Open quotation detail view
2. Click **Delete** button (red)
3. Confirm deletion
4. Quotation is permanently removed

## Data Structure

### Quotation Object:
```javascript
{
    id: 1729425600000,                    // Timestamp
    date: "2025-10-20T12:30:00.000Z",    // ISO date string
    status: "pending",                     // pending/accepted/rejected/converted
    total: 275.50,                         // Total price
    items: [                               // Array of quotation items
        {
            id: 1729425601000,
            itemName: "Phone Stand",
            machineName: "Ender 3 Pro",
            materialName: "PLA White",
            weight: 50,
            hours: 2,
            minutes: 30,
            quantity: 5,
            unitPrice: 27.50,
            totalPrice: 137.50
        }
    ]
}
```

## Storage Location
- **Saved Quotations**: `localStorage.savedQuotations`
- **Converted Orders**: `localStorage.orders`

## Navigation Between Tabs

### From Price Calculator to Quotations:
- Click **View All Quotations** button in Quotation Creator section
- Automatically switches to Quotations tab

### From Quotations to Price Calculator:
- Click **+ Create New Quotation** button
- Automatically switches to Price Calculator tab

## Workflow Example

1. **Create Quotation**:
   - Admin creates a quotation with 3 items
   - Total: Rs. 500
   - Status: Pending

2. **Send to Customer**:
   - Print the quotation
   - Send to customer (email/physical)

3. **Customer Approves**:
   - View quotation in Quotations tab
   - Click "Convert to Order"
   - System creates order
   - Status changes to "Converted"

4. **Process Order**:
   - Order appears in Orders tab
   - Admin can track production
   - Update order status as work progresses

## Benefits

✅ **Organized**: All quotations in one place  
✅ **Professional**: Clean, printable format  
✅ **Efficient**: Quick conversion to orders  
✅ **Trackable**: Status system for better management  
✅ **Integrated**: Seamless workflow with price calculator  
✅ **Persistent**: All data saved locally  

## Future Enhancements (Possible)

- Export quotations to PDF
- Email quotations directly to customers
- Add customer information to quotations
- Quotation expiry dates
- Multiple pricing tiers
- Quotation templates
- Comparison tool for multiple quotations
- Analytics dashboard for quotation success rate

## Notes

- All quotations are saved locally in browser localStorage
- Data persists between sessions
- No server integration yet (ready for API integration)
- Quotations can be converted to orders only once
- Print function opens in new window for easy printing
- Clean, professional format for customer-facing documents
