# Quotation Number Format - FABNEST 3D

## Format: QPN25XXX

### Structure:
- **QPN** - Fixed prefix (Quotation Print Number)
- **25** - Last 2 digits of current year (2025 → 25, 2026 → 26)
- **XXX** - Sequential 3-digit number (001, 002, 003, etc.)

### Examples:
- First quotation of 2025: **QPN25001**
- Second quotation of 2025: **QPN25002**
- 100th quotation of 2025: **QPN25100**
- - In 2026, first quotation: `QPN26001`

## How It Works:

1. **Auto-Generation**: Number is automatically generated when you open the quotation creator
2. **Sequential Counter**: Increments by 1 for each new quotation
3. **Year Auto-Update**: Automatically uses current year
4. **Persistent**: Counter is saved in browser localStorage

## Counter Management:

The counter is stored in: `localStorage.quotationCounter`

### To Reset Counter (if needed):
Open browser console and run:
```javascript
localStorage.setItem('quotationCounter', '0');
```

### To Set Counter to Specific Number:
```javascript
localStorage.setItem('quotationCounter', '100'); // Next will be QPN25101
```

## Validation:

### Required Fields (Cannot Save/Print Without):
✅ **Customer Name** - Must be filled
✅ **Customer Address** - Must be filled

### Visual Feedback:
- Red border appears on missing required fields
- Focus automatically moves to the missing field
- Error notification shows which field is missing
- Border returns to normal after 3 seconds

### Optional Fields:
- Phone Number
- Email Address

## Usage Example:

### Scenario: Creating 3 quotations in 2025

1. **First Quotation**:
   - Number: QPN25001
   - Customer: ABC Company
   - Result: Saved successfully

2. **Second Quotation**:
   - Number: QPN25002
   - Customer: XYZ Industries
   - Result: Saved successfully

3. **Third Quotation** (Missing address):
   - Number: QPN25003
   - Customer: John Doe
   - Address: (empty)
   - Result: ❌ Error - "Customer Address is required!"
   - Field highlighted in red
   - Must fill before saving

4. **Third Quotation** (Corrected):
   - Number: QPN25003
   - Customer: John Doe
   - Address: 123 Main St
   - Result: ✅ Saved successfully

## Benefits:

✅ **Professional**: Industry-standard format
✅ **Sequential**: Easy tracking and reference
✅ **Year-Based**: Clear organization by year
✅ **Auto-Generated**: No manual entry needed
✅ **Unique**: No duplicate numbers
✅ **Validated**: Cannot save incomplete quotations

## Notes:

- Counter continues even if quotations are deleted
- Counter is browser-specific (different browsers will have different counters)
- For production use, consider server-side counter for consistency across devices
- Year updates automatically on January 1st
