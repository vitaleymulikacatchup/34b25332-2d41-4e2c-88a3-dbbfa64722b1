"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import { useProductCatalog } from "@/hooks/useProductCatalog";

export default function ShopPage() {
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });

    if (isLoading) {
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
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleFullscreen
                            navItems={[{ "name": "Home", "id": "/" }, { "name": "About", "id": "about" }, { "name": "Features", "id": "features" }, { "name": "Solutions", "id": "solutions" }, { "name": "Contact", "id": "contact" }, { "name": "Shop", "id": "/shop" }]}
                            brandName="InDark"
                            bottomLeftText="Innovating the Future"
                            bottomRightText="hello@indark.com"
                            button={{ text: "Cart", onClick: () => {} }} 
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading products...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterLogoReveal
                            logoText="InDark"
                            leftLink={{ text: "Privacy Policy", href: "/privacy" }}
                            rightLink={{ text: "Terms of Service", href: "/terms" }}
                            useInvertedBackground={true}
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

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
                <div id="navbar" data-section="navbar">
                    <NavbarStyleFullscreen
                        navItems={[{ "name": "Home", "id": "/" }, { "name": "About", "id": "about" }, { "name": "Features", "id": "features" }, { "name": "Solutions", "id": "solutions" }, { "name": "Contact", "id": "contact" }, { "name": "Shop", "id": "/shop" }]}
                        brandName="InDark"
                        bottomLeftText="Innovating the Future"
                        bottomRightText="hello@indark.com"
                        button={{ text: "Cart", onClick: () => {} }} 
                    />
                </div>
                <div id="product-catalog" data-section="product-catalog">
                    <ProductCatalog
                        layout="page"
                        products={products}
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products..."
                        filters={filters}
                        emptyMessage="No products found"
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterLogoReveal
                        logoText="InDark"
                        leftLink={{ text: "Privacy Policy", href: "/privacy" }}
                        rightLink={{ text: "Terms of Service", href: "/terms" }}
                        useInvertedBackground={true}
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}
