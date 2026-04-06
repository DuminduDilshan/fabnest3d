# FABNEST 3D - Advanced Pricing Calculator System

## Overview
The new pricing calculator system allows admins to create machine and material profiles with custom formulas, then build detailed quotations with multiple items, customer information, and automatic calculations including discounts.

## Features

### 1. Machine Profile Management
- **Create machine profiles** with:
  - Profile Name (e.g., "Ender 3 Pro")
  - Machine Rate (Rs./hour)
  - Electricity Rate (Rs./hour)
  - Service Rate (Rs./hour)
  - Custom Calculation Formula

- **Available Variables in Formula:**
  - `{hours}` - Print hours
  - `{minutes}` - Print minutes
  - `{machine_rate}` - Machine rate per hour
  - `{electricity_rate}` - Electricity rate per hour
  - `{service_rate}` - Service rate per hour
  - `{material_weight}` - Material weight in grams
  - `{material_price}` - Material price per gram

- **Default Formula:**
  ```
  ({hours} + {minutes}/60) * ({machine_rate} + {electricity_rate} + {service_rate}) + ({material_weight} * {material_price})
  ```
  This calculates: (Time in hours) × (Total hourly rate) + Material cost

### 2. Material Profile Management
- **Create material profiles** with:
  - Material Name (e.g., "PLA White", "PETG", "Resin")
  - Price Per Gram (Rs.)

### 3. Quotation Creator

#### Quotation Header (Auto-filled):
- **Quotation Number**: Automatically generated (e.g., QTN-1729425600000)
- **Date**: Auto-filled with current date
- **Valid Until**: Auto-filled (14 days from current date)

#### Customer Information (Required):
- Customer Name *
- Address *
- Phone Number (optional)
- Email (optional)

#### Add Items to Quotation:
For each item, enter:
- Item Name
- Machine Profile (select from saved profiles)
- Material Profile (select from saved profiles)
- Material Weight (grams)
- Print Hours
- Print Minutes
- Quantity

#### Automatic Calculation:
The system automatically:
1. Calculates machine cost using the selected machine's formula
2. Calculates material cost = weight × material price per gram
3. Calculates unit price = machine cost + material cost
4. Calculates total price = unit price × quantity

#### Quotation Table:
Displays all items with:
- Item Name
- Unit Price
- Quantity
- Total Price per item
- Remove option

#### Quotation Summary:
Shows:
- Detailed breakdown of each item
- **Subtotal** (sum of all items before discount)
- **Discount Rate** (adjustable percentage, 0-100%)
- **Discount Amount** (calculated automatically)
- **Total Project Price** (after discount)

### 4. Actions Available

- **Save Quotation**: Saves the quotation to localStorage
- **Print Quotation**: Opens a print-friendly version in a new window
- **Clear Quotation**: Removes all items from current quotation

## How to Use

### Step 1: Create Machine Profiles
1. Go to Admin Panel → Price Calculator
2. Click "+ Add Machine" in Machine Profiles section
3. Enter machine details and formula
4. Click "Save Machine"

### Step 2: Create Material Profiles
1. Click "+ Add Material" in Material Profiles section
2. Enter material name and price per gram
3. Click "Save Material"

### Step 3: Create a Quotation
1. Click "+ Add Item" in the Quotation Creator section
2. Fill in all item details:
   - Item name (e.g., "Custom Phone Stand")
   - Select machine profile
   - Select material profile
   - Enter weight in grams
   - Enter print time (hours and minutes)
   - Enter quantity
3. Click "Calculate & Add to Quotation"
4. Repeat for additional items

### Step 4: Save or Print
- Review the quotation summary
- Click "Save Quotation" to save
- Click "Print Quotation" to generate a printable version
- Click "Clear" to start a new quotation

## Example Formulas

### Recommended Complete Formula (Machine + Material):
```
({hours} + {minutes}/60) * ({machine_rate} + {electricity_rate} + {service_rate}) + ({material_weight} * {material_price})
```
This is the recommended formula that includes both machine/time costs AND material costs.

### Time-based Only (Machine costs without material):
```
({hours} + {minutes}/60) * ({machine_rate} + {electricity_rate} + {service_rate})
```
Note: If you use this formula, material costs will be added automatically.

### Advanced Formula with Material Markup:
```
({hours} + {minutes}/60) * ({machine_rate} + {electricity_rate} + {service_rate}) + ({material_weight} * {material_price} * 1.2)
```
Adds 20% markup on material costs.

### Premium Pricing (Time with 1.5x multiplier):
```
({hours} + {minutes}/60) * ({machine_rate} * 1.5 + {electricity_rate} + {service_rate}) + ({material_weight} * {material_price})
```

### Complex Formula (Rush job with 50% premium on machine time):
```
({hours} + {minutes}/60) * ({machine_rate} * 1.5 + {electricity_rate} + {service_rate}) + ({material_weight} * {material_price})
```

### Budget Formula (Lower service rate for bulk):
```
({hours} + {minutes}/60) * ({machine_rate} + {electricity_rate} + {service_rate} * 0.5) + ({material_weight} * {material_price} * 0.9)
```

## Data Storage

All profiles and quotations are stored in:
- `localStorage.machineProfiles` - Machine profiles
- `localStorage.materialProfiles` - Material profiles
- `localStorage.savedQuotations` - Saved quotations

## Default Profiles

### Default Machines:
1. **Ender 3 Pro (FDM)**
   - Machine Rate: Rs. 5/hour
   - Electricity: Rs. 2/hour
   - Service: Rs. 3/hour

2. **Resin Printer**
   - Machine Rate: Rs. 8/hour
   - Electricity: Rs. 3/hour
   - Service: Rs. 5/hour

### Default Materials:
1. PLA White - Rs. 0.05/g
2. PLA Black - Rs. 0.05/g
3. PETG - Rs. 0.07/g
4. ABS - Rs. 0.06/g
5. Resin Standard - Rs. 0.15/g

## Tips

1. **Create accurate machine profiles**: Include all costs (machine, electricity, service) for accurate pricing
2. **Custom formulas**: The formula in each machine profile determines the ENTIRE calculation - make sure to include both machine time costs AND material costs in your formula
3. **Formula flexibility**: You can create different pricing strategies by adjusting the formula (rush jobs, bulk discounts, premium finishes, etc.)
4. **Material prices**: Update material prices regularly to reflect market rates
5. **Detailed quotations**: Add all items to provide transparent pricing to customers
6. **Save frequently**: Save quotations to avoid losing data
7. **Test formulas**: Create a test item to verify your formula calculates correctly before using it for real quotations

## Example Calculation

**Scenario:**
- Item: Custom Phone Stand
- Machine: Ender 3 Pro (Machine: Rs.5/hr, Electricity: Rs.2/hr, Service: Rs.3/hr)
- Material: PLA White (Rs.0.05/gram)
- Weight: 50 grams
- Time: 2 hours 30 minutes
- Quantity: 5 pieces

**Formula:**
```
({hours} + {minutes}/60) * ({machine_rate} + {electricity_rate} + {service_rate}) + ({material_weight} * {material_price})
```

**Calculation:**
```
= (2 + 30/60) * (5 + 2 + 3) + (50 * 0.05)
= (2 + 0.5) * 10 + 2.5
= 2.5 * 10 + 2.5
= 25 + 2.5
= Rs. 27.50 (unit price)
```

**Total for 5 pieces:** Rs. 27.50 × 5 = **Rs. 137.50**

## Future Enhancements

- Export quotations to PDF
- Email quotations to customers
- Track quotation history
- Add discount/markup options
- Multi-currency support
