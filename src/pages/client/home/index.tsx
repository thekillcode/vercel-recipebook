import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, Heart, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Mock data for demonstration
const featuredRecipes = [
  {
    id: 1,
    title: "Creamy Garlic Pasta",
    description: "A delicious and creamy pasta dish with fresh herbs",
    image: "/api/placeholder/400/300",
    chef: "Maria Rodriguez",
    rating: 4.8,
    cookTime: 25,
    likes: 124
  },
  {
    id: 2,
    title: "Avocado Toast Breakfast",
    description: "Healthy and delicious avocado toast with poached eggs",
    image: "/api/placeholder/400/300",
    chef: "James Wilson",
    rating: 4.6,
    cookTime: 15,
    likes: 89
  },
  {
    id: 3,
    title: "Chocolate Lava Cake",
    description: "Decadent chocolate cake with molten center",
    image: "/api/placeholder/400/300",
    chef: "Sarah Chen",
    rating: 4.9,
    cookTime: 35,
    likes: 203
  }
];

const featuredChefs = [
  {
    id: 1,
    name: "Maria Rodriguez",
    specialty: "Mexican Cuisine",
    recipes: 24,
    rating: 4.8,
    avatar: "/api/placeholder/100/100"
  },
  {
    id: 2,
    name: "James Wilson",
    specialty: "Italian Cuisine",
    recipes: 18,
    rating: 4.7,
    avatar: "/api/placeholder/100/100"
  },
  {
    id: 3,
    name: "Sarah Chen",
    specialty: "Asian Fusion",
    recipes: 32,
    rating: 4.9,
    avatar: "/api/placeholder/100/100"
  }
];

const categories = [
  { name: "Breakfast", count: 156, icon: "🌅", color: "bg-orange-50" },
  { name: "Lunch", count: 234, icon: "🌞", color: "bg-green-50" },
  { name: "Dinner", count: 189, icon: "🌙", color: "bg-blue-50" },
  { name: "Dessert", count: 98, icon: "🍰", color: "bg-pink-50" },
  { name: "Vegetarian", count: 167, icon: "🥦", color: "bg-emerald-50" },
  { name: "Quick & Easy", count: 145, icon: "⚡", color: "bg-yellow-50" }
];

const Page = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-linear-to-r from-primary/10 to-primary/5 py-20">
        <div className="max-w-11/12 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing
              <span className="text-primary"> Recipes</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join our community of passionate chefs and food lovers. Explore thousands of recipes, 
              rate your favorites, and support talented chefs.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/recipes">Explore Recipes</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/chefs">Meet Chefs</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-11/12 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
          <p className="text-muted-foreground">Find recipes for every occasion</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center text-2xl mx-auto mb-3`}>
                    {category.icon}
                  </div>
                  <h3 className="font-semibold mb-1">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.count} recipes</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="max-w-11/12 mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">Featured Recipes</h2>
            <p className="text-muted-foreground">Handpicked recipes from our top chefs</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/recipes">View All</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted relative">
                  <img 
                    src={recipe.image} 
                    alt={recipe.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg">{recipe.title}</h3>
                    <Button variant="ghost" size="icon">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{recipe.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{recipe.cookTime}m</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{recipe.rating}</span>
                      </div>
                    </div>
                    <div className="text-muted-foreground">by {recipe.chef}</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Chefs */}
      <section className="max-w-11/12 mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">Featured Chefs</h2>
            <p className="text-muted-foreground">Meet our talented community of chefs</p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/chefs">View All Chefs</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredChefs.map((chef, index) => (
            <motion.div
              key={chef.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 overflow-hidden">
                  <img 
                    src={chef.avatar} 
                    alt={chef.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-1">{chef.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{chef.specialty}</p>
                
                <div className="flex justify-center gap-6 text-sm mb-4">
                  <div className="flex items-center gap-1">
                    <ChefHat className="h-4 w-4" />
                    <span>{chef.recipes} recipes</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{chef.rating}</span>
                  </div>
                </div>
                
                <Button size="sm" asChild>
                  <Link to={`/chefs/${chef.id}`}>View Profile</Link>
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary/5 py-16">
        <div className="max-w-11/12 mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Start Cooking?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of food lovers discovering new recipes every day. 
              Save your favorites, rate recipes, and support amazing chefs.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link to="/register">Join Now</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/recipes">Browse Recipes</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Page;