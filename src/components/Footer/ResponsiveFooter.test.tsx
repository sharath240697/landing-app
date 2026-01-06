import { render, screen } from '@testing-library/react';
import ResponsiveFooter from './ResponsiveFooter';


test('renders Footer', () => {
  render(<ResponsiveFooter />);
  const webpageFooterElement = screen.getByText('About US'); // Replace 'your-component-role' with the appropriate ARIA role or test ID
  expect(webpageFooterElement).toBeInTheDocument();
});

