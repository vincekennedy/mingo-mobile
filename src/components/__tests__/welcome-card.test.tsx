import { render, screen } from '@testing-library/react-native';

import { WelcomeCard } from '@/components/welcome-card';

describe('WelcomeCard', () => {
  it('shows the app name and tagline', async () => {
    await render(<WelcomeCard />);

    expect(screen.getByTestId('welcome-card')).toBeOnTheScreen();
    expect(screen.getByText('Mingo')).toBeOnTheScreen();
    expect(screen.getByText('Custom bingo for iOS and Android.')).toBeOnTheScreen();
  });
});
