"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { useBlogPosts } from "@/hooks/useBlogPosts";

export default function BlogPage() {
    const { posts, isLoading } = useBlogPosts();

    return (
        <ThemeProvider
            defaultButtonVariant="expand-hover"
            defaultTextAnimation="entrance-slide"
            borderRadius="soft"
            contentWidth="mediumSmall"
            sizing="largeSizeMediumTitles"
            background="noiseDiagonalGradient"
            cardStyle="soft-shadow"
            primaryButtonStyle="primary-glow"
            secondaryButtonStyle="layered"
            headingFontWeight="semibold"
        >
            <ReactLenis root>
                <NavbarStyleFullscreen
                    navItems={[
                        { name: "Home", id: "/" },
                        { name: "About", id: "about" },
                        { name: "Features", id: "features" },
                        { name: "Solutions", id: "solutions" },
                        { name: "Contact", id: "contact" },
                    ]}
                    brandName="InDark"
                    bottomLeftText="Innovating the Future"
                    bottomRightText="hello@indark.com"
                />

                {isLoading ? (
                    <div className="w-content-width mx-auto py-20 text-center">
                        <p className="text-foreground">Loading posts...</p>
                    </div>
                ) : (
                    <BlogCardThree
                        blogs={posts}
                        title="Featured Articles"
                        description="Explore our latest insights"
                        animationType="slide-up"
                        textboxLayout="default"
                        useInvertedBackground={false}
                    />
                )}

                <FooterLogoReveal
                    logoText="InDark"
                    leftLink={{ text: "Privacy Policy", href: "/privacy" }}
                    rightLink={{ text: "Terms of Service", href: "/terms" }}
                    useInvertedBackground={true}
                />
            </ReactLenis>
        </ThemeProvider>
    );
}
