tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Nunito', 'sans-serif'],
            },
            colors: {
                primary: '#1e3a8a', // Dark Navy Blue for headings
                secondary: '#4b5563', // Grayish for body text
                accent: {
                    green: '#22c55e',
                    red: '#ef4444',
                    pink: '#ec4899',
                    purple: '#8b5cf6',
                    yellow: '#f59e0b',
                    blue: '#3b82f6'
                },
                pastel: {
                    green: '#dcfce7',
                    yellow: '#fef3c7',
                    blue: '#dbeafe',
                    pink: '#fce7f3',
                    purple: '#ede9fe'
                }
            },
            boxShadow: {
                'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
            }
        }
    }
}
