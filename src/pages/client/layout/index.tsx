// layout.tsx
import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ChefHat, Search, Heart, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { useState } from 'react';

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 sticky top-0 z-50">
        <div className="max-w-11/12 mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 font-bold text-xl">
              <ChefHat className="h-6 w-6 text-primary" />
              <span className="hidden sm:inline">Recipe Book</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/recipes" className="text-sm font-medium hover:text-primary transition-colors">
                Recipes
              </Link>
              <Link to="/chefs" className="text-sm font-medium hover:text-primary transition-colors">
                Chefs
              </Link>
              <Link to="/categories" className="text-sm font-medium hover:text-primary transition-colors">
                Categories
              </Link>
              <Link to="/occasions" className="text-sm font-medium hover:text-primary transition-colors">
                Occasions
              </Link>
            </nav>

            {/* Search Bar - Desktop */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search recipes..."
                  className="pl-10 pr-4"
                />
              </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center gap-4">
              {/* Mobile Search Button */}
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Search className="h-5 w-5" />
              </Button>
              
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>

              {/* Mobile Menu Trigger */}
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[250px] sm:w-[400px] p-4">
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Main navigation menu for Recipe Book
                  </SheetDescription>
                  
                  {/* Mobile Menu Content */}
                  <div className="flex flex-col h-full">
                    {/* Logo */}
                    <div className="flex items-center gap-2 font-bold text-xl pb-6 border-b">
                      <ChefHat className="h-6 w-6 text-primary" />
                      Recipe Book
                    </div>

                    {/* Mobile Search */}
                    <div className="py-6 border-b">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          type="search"
                          placeholder="Search recipes..."
                          className="pl-10 pr-4"
                        />
                      </div>
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="flex-1 py-2">
                      <ul className="space-y-4">
                        <li>
                          <Link 
                            to="/recipes" 
                            className="block font-medium hover:text-primary transition-colors py-2"
                            onClick={closeMobileMenu}
                          >
                            Recipes
                          </Link>
                        </li>
                        <li>
                          <Link 
                            to="/chefs" 
                            className="block font-medium hover:text-primary transition-colors py-2"
                            onClick={closeMobileMenu}
                          >
                            Chefs
                          </Link>
                        </li>
                        <li>
                          <Link 
                            to="/categories" 
                            className="block font-medium hover:text-primary transition-colors py-2"
                            onClick={closeMobileMenu}
                          >
                            Categories
                          </Link>
                        </li>
                        <li>
                          <Link 
                            to="/occasions" 
                            className="block font-medium hover:text-primary transition-colors py-2"
                            onClick={closeMobileMenu}
                          >
                            Occasions
                          </Link>
                        </li>
                      </ul>
                    </nav>

                    {/* Quick Links */}
                    <div className="pt-6 border-t">
                      <h3 className="font-semibold mb-4">Quick Links</h3>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link 
                            to="/about" 
                            className="text-muted-foreground hover:text-foreground block py-1"
                            onClick={closeMobileMenu}
                          >
                            About Us
                          </Link>
                        </li>
                        <li>
                          <Link 
                            to="/contact" 
                            className="text-muted-foreground hover:text-foreground block py-1"
                            onClick={closeMobileMenu}
                          >
                            Contact
                          </Link>
                        </li>
                        <li>
                          <Link 
                            to="/faq" 
                            className="text-muted-foreground hover:text-foreground block py-1"
                            onClick={closeMobileMenu}
                          >
                            FAQ
                          </Link>
                        </li>
                        <li>
                          <Link 
                            to="/donate" 
                            className="text-muted-foreground hover:text-foreground block py-1"
                            onClick={closeMobileMenu}
                          >
                            Support Site
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Mobile Search Bar - Below header */}
          <div className="lg:hidden pb-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search recipes..."
                className="pl-10 pr-4"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Outlet for pages */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="max-w-11/12 mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-lg">
                <ChefHat className="h-5 w-5 text-primary" />
                Recipe Book
              </div>
              <p className="text-sm text-muted-foreground">
                Discover amazing recipes from talented chefs around the world.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/recipes" className="text-muted-foreground hover:text-foreground">All Recipes</Link></li>
                <li><Link to="/chefs" className="text-muted-foreground hover:text-foreground">Chefs</Link></li>
                <li><Link to="/categories" className="text-muted-foreground hover:text-foreground">Categories</Link></li>
                <li><Link to="/occasions" className="text-muted-foreground hover:text-foreground">Occasions</Link></li>
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/categories/breakfast" className="text-muted-foreground hover:text-foreground">Breakfast</Link></li>
                <li><Link to="/categories/lunch" className="text-muted-foreground hover:text-foreground">Lunch</Link></li>
                <li><Link to="/categories/dinner" className="text-muted-foreground hover:text-foreground">Dinner</Link></li>
                <li><Link to="/categories/dessert" className="text-muted-foreground hover:text-foreground">Dessert</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
                <li><Link to="/faq" className="text-muted-foreground hover:text-foreground">FAQ</Link></li>
                <li><Link to="/donate" className="text-muted-foreground hover:text-foreground">Support Site</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Recipe Book. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;