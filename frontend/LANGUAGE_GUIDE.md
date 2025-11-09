# Multi-Language Support Guide

## Supported Languages

### 1. English (en)
- Default language
- Full coverage of all UI elements
- Left-to-right (LTR) layout

### 2. Japanese (ja) - 日本語
- Complete translation of all interface elements
- Left-to-right (LTR) layout
- Proper Japanese typography

### 3. Arabic (ar) - العربية
- Complete translation of all interface elements
- Right-to-left (RTL) layout automatically applied
- Proper Arabic typography
- Sidebar moves to the right side
- All content flows right-to-left

## How to Switch Languages

1. **Using the Header Dropdown:**
   - Look for the globe icon (🌐) in the header
   - Click on the language dropdown
   - Select your preferred language:
     - English
     - 日本語 (Japanese)
     - العربية (Arabic)

2. **Automatic Language Detection:**
   - The application can detect your browser's language preference
   - On first load, it will attempt to use your browser's language
   - Falls back to English if your language is not supported

## Translation Coverage

All major UI elements are translated:

### Navigation
- Dashboard
- Products
- Analytics
- Reports
- Users
- Settings
- Logout

### Product Management
- Product List
- Product Details
- Create Product
- Edit Product
- Delete Product
- Search products
- Product ID
- Product Name
- Description
- Category
- Status
- Actions

### Rate Matrix
- Rate Matrix title
- Add Rate
- Edit Rate
- Delete Rate
- Tier
- Min Amount
- Max Amount
- Rate (%)
- Effective From

### Term Profiles
- Term Profiles title
- Add Term
- Edit Term
- Delete Term
- Term (Months)
- Min Amount
- Max Amount
- Base Rate (%)
- Effective From

### Business Rules
- Business Rules title
- Add Rule
- Edit Rule
- Delete Rule
- Rule Type
- Rule Value
- Effective From

### Common Actions
- Yes / No
- Confirm
- Close
- Submit
- Reset
- Filter
- Export
- Import
- Refresh
- Active / Inactive
- All
- Save Changes
- Cancel
- Back to List

## RTL (Right-to-Left) Support

When Arabic is selected:
- The entire layout flips to RTL
- Sidebar moves to the right side
- Text alignment changes to right
- Icons and buttons reposition appropriately
- All margins and paddings adjust automatically

## Adding New Translations

To add translations for a new language:

1. Create a new folder in `src/locales/[language-code]/`
2. Add a `translation.json` file with all keys
3. Update `src/i18n.js` to import and register the new language
4. Add the language option to the Header dropdown

Example structure:
```json
{
  "app": {
    "title": "Your Translation",
    "subtitle": "Your Subtitle"
  },
  "nav": {
    "dashboard": "Your Translation",
    ...
  }
}
```

## Translation Keys Reference

All translation keys follow a hierarchical structure:
- `app.*` - Application-level strings
- `nav.*` - Navigation items
- `products.*` - Product management
- `rateMatrix.*` - Rate matrix section
- `termProfile.*` - Term profiles section
- `businessRules.*` - Business rules section
- `common.*` - Common actions and labels

## Testing Different Languages

1. **English:** Default, no special considerations
2. **Japanese:** Test with longer character strings, ensure proper wrapping
3. **Arabic:** Test RTL layout, ensure all elements are properly mirrored

## Browser Language Detection

The application uses `i18next-browser-languagedetector` which checks:
1. Query string parameter (?lng=en)
2. Cookie
3. localStorage
4. sessionStorage
5. Navigator language
6. HTML tag language attribute

## Persistence

The selected language is automatically saved to:
- localStorage (persists across sessions)
- Falls back to browser language if no preference is saved

## Best Practices

1. Always use translation keys instead of hardcoded strings
2. Keep translations concise for UI elements
3. Test all languages after making changes
4. Ensure RTL layout works correctly for Arabic
5. Use consistent terminology across translations
