# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


## Mobile Responsiveness & Testing

- Implemented tablet, mobile, and extra-small screen breakpoints.
- Added touch-friendly interactions for touchscreen devices.
- Optimized layouts for mobile screens.
- Added keyboard focus accessibility.
- Supported reduced-motion preferences.
- Added automated responsive CSS tests using Vitest.
- Verified city validation and responsive CSS test cases.


## ♿ Accessibility Improvements

SkyCast was enhanced with accessibility best practices to provide an inclusive and user-friendly experience.

### Implemented Features

- Added ARIA labels to buttons, inputs and interactive elements.
- Implemented keyboard navigation for forecast tabs using Arrow keys, Home and End.
- Added accessible loading and error announcements.
- Improved colour contrast to meet WCAG readability guidelines.
- Added visible keyboard focus indicators.
- Used semantic HTML elements and accessible tab roles.
- Added accessible temperature selection controls.

### Accessibility Testing

- Tool: Google Chrome Lighthouse
- Category: Accessibility
- Final Accessibility Score: 100/100

### Design Decisions

- Used a dark navy background with light text for comfortable readability.
- Used high-contrast blue buttons for important actions.
- Added yellow focus indicators to make keyboard navigation visible.
- Kept the interface clean, responsive and easy to navigate.
