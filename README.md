# Contact Form Submission & Accessible Validation Fix

A self-contained before-and-after bug-fix demonstration project showing the broken implementation, the root cause, the fix, and measured verification results.

- **Live Before & After Demo:** https://donnareilly.github.io/fix-contact-form-validation/
- **Author:** Donna Reilly — Web Designer & WordPress / Front-End Developer, Dublin, Ireland ([donnareilly.site](https://donnareilly.site))

## Before & After Comparison

![Before and After Comparison](screenshots/comparison.png)

## Problem

Submitting the contact form caused a silent page reload with no validation messages or confirmation, losing everything the visitor typed.

## Root Cause

`app.js` queried `#contactForm` instead of `#contact-form` (throwing `TypeError: Cannot read properties of null`), never called `event.preventDefault()`, and had no field validation or ARIA error wiring.

## The Fix

Bound the listener to `#contact-form` with `event.preventDefault()`, added email/name/message validators, connected inline errors via `aria-invalid` and `aria-describedby`, focused the first invalid input, and guarded against double submission.

```js
const invalidIds = Object.keys(validators).filter((id) => !validateField(id));
if (invalidIds.length > 0) {
  document.getElementById(invalidIds[0]).focus();
  return;
}
```

## Measured Results

| Check | Before (Broken) | After (Fixed) |
| :--- | :--- | :--- |
| Verification | **2 uncaught JS errors**; submitting empty/invalid inputs reloaded the page with **0 inline error messages**. | **0 JS errors**; invalid submit shows **3 accessible ARIA inline error messages** and focuses the first invalid field. |

## How to Run Locally

Open `before/index.html` and `after/index.html` in a browser and submit with empty, invalid, and valid details.

## Individual Screenshots

| Before (Broken) | After (Fixed) |
| :---: | :---: |
| ![Before](screenshots/before.png) | ![After](screenshots/after.png) |

---

Built by **Donna Reilly** in Dublin, Ireland · Portfolio & services at [https://donnareilly.site](https://donnareilly.site).
