import {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
 
const nextConfig: NextConfig = {
    allowedDevOrigins:[
        'localhost',
        "192.168.112.1",
    ]
};
 
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);