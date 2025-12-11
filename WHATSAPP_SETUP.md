# WhatsApp Integration Setup Guide

## How to Change the WhatsApp Number

The contact form on your website sends messages directly to WhatsApp. Here's how to configure your WhatsApp number:

### Step 1: Locate the Configuration File

Open the file: `src/pages/Contact.jsx`

### Step 2: Find the WhatsApp Number Line

Look for **Line 73** in the `handleSubmit` function:

```javascript
const whatsappNumber = '919876543210';
```

### Step 3: Replace with Your Number

Replace `'919876543210'` with your WhatsApp number in the correct format.

### Number Format Examples

The format is: **Country Code + Phone Number** (no spaces, no plus sign)

| Country | Format | Example |
|---------|--------|---------|
| India | 91 + 10-digit number | `919876543210` |
| USA | 1 + 10-digit number | `11234567890` |
| UK | 44 + 10-digit number | `447123456789` |
| Australia | 61 + 9-digit number | `61412345678` |
| Canada | 1 + 10-digit number | `11234567890` |
| UAE | 971 + 9-digit number | `971501234567` |

### Step 4: Save and Rebuild

After changing the number:

1. Save the file
2. Rebuild the project:
   ```bash
   npm run build
   ```

3. Redeploy your website

## How It Works

When a visitor submits the contact form:

1. Form validates all fields (name, email, phone, message)
2. Creates a formatted WhatsApp message with the form data
3. Opens WhatsApp Web (desktop) or WhatsApp App (mobile)
4. Pre-fills the message to your configured number
5. User clicks "Send" in WhatsApp to send the message

## Testing the Integration

1. Fill out the contact form on your website
2. Click "Send via WhatsApp"
3. WhatsApp should open with:
   - Your number as recipient
   - Pre-filled message with form details
4. Click Send in WhatsApp to complete

## Message Format

The WhatsApp message will look like this:

```
*New Inquiry from Website*

*Name:* John Doe
*Email:* john@example.com
*Phone:* 9876543210
*Message:* I'm interested in your dining tables...
```

## Troubleshooting

### WhatsApp Doesn't Open
- Ensure WhatsApp is installed (mobile) or accessible (desktop)
- Check if the number format is correct (no + or spaces)
- Verify WhatsApp Web is not blocked by browser

### Wrong Number Receiving Messages
- Double-check the number in `Contact.jsx` Line 73
- Ensure you rebuilt the project after changes
- Clear browser cache and reload

### Message Not Pre-filled
- Check if special characters in message are properly encoded
- Ensure the `%0A` (newline) encoding is present

## Advanced Customization

### Change Message Template

In `Contact.jsx`, around **Line 75-79**, you can modify the message template:

```javascript
const message = `*New Inquiry from Website*%0A%0A` +
  `*Name:* ${formData.name}%0A` +
  `*Email:* ${formData.email}%0A` +
  `*Phone:* ${formData.phone}%0A` +
  `*Message:* ${formData.message}`;
```

**Note:**
- `%0A` = Line break
- `*text*` = Bold text in WhatsApp
- Use `%0A%0A` for double line break

### Add More Fields

To add additional form fields to the WhatsApp message:

1. Add the field to the form in `Contact.jsx`
2. Add it to the `formData` state
3. Add validation in `validateForm()`
4. Include it in the message template

### Change Button Text

Line 264 in `Contact.jsx`:
```javascript
{isSubmitting ? 'Sending...' : 'Send via WhatsApp'}
```

Change `'Send via WhatsApp'` to your preferred text.

## Security Notes

- The WhatsApp number is visible in the browser's source code
- This is a client-side integration (no server required)
- No data is stored or saved anywhere
- Messages go directly from user to your WhatsApp

## Alternative: Business WhatsApp

If you use WhatsApp Business API:

1. Get your Business WhatsApp number
2. Use the same format as above
3. Consider adding business hours auto-reply
4. Enable quick replies for common questions

---

Need help? Check the main README.md file for more documentation.
