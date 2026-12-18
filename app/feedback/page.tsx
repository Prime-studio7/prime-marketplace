"use client";

import { useState } from "react";
import { Star, User, Clock, MessageSquare, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const reviews = [
  {
    id: "1",
    user: "MikeR",
    avatar: null,
    product: "Premium Police MDT System",
    rating: 5,
    comment: "Best MDT system I've used. Clean code and excellent support. Highly recommended!",
    date: "2 days ago",
    verified: true,
  },
  {
    id: "2",
    user: "SarahL",
    avatar: null,
    product: "Modern City MLO Pack",
    rating: 5,
    comment: "Stunning interiors that really bring the city to life. The performance is great too.",
    date: "1 week ago",
    verified: true,
  },
  {
    id: "3",
    user: "JakeT",
    avatar: null,
    product: "Advanced Vehicle Shop",
    rating: 4,
    comment: "Great vehicle shop system, easy to configure and works perfectly with QB-Core.",
    date: "2 weeks ago",
    verified: true,
  },
  {
    id: "4",
    user: "RoleplayKing",
    avatar: null,
    product: "Gang System & Territory",
    rating: 5,
    comment: "The gang system is exactly what we needed for our server. Excellent quality!",
    date: "3 weeks ago",
    verified: true,
  },
  {
    id: "5",
    user: "CityLifeRP",
    avatar: null,
    product: "Customizable Phone App",
    rating: 4,
    comment: "Modern phone with lots of features. The UI is very clean and responsive.",
    date: "1 month ago",
    verified: true,
  },
];

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

  return (
    <div className="min-h-[calc(100vh-200px)]">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h1 className="text-4xl font-display font-bold text-white mb-4">Customer Reviews</h1>
              <p className="text-gray-400">
                See what our customers have to say about our products and services.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">{averageRating.toFixed(1)}</span>
                <span className="text-sm text-gray-400">({reviews.length} reviews)</span>
              </div>
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`h-4 w-4 ${star <= Math.round(averageRating) ? "fill-current" : "text-gray-600"}`} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left: Reviews List */}
            <div className="lg:col-span-8 space-y-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="p-6 rounded-2xl border border-white/10 bg-dark-800"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-dark-700 flex items-center justify-center text-sm font-medium text-gray-400">
                        {review.user.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-white">{review.user}</h4>
                        <span className="text-xs text-green-400 flex items-center gap-1">
                          <ShieldCheck className="h-2 w-2" /> Verified Purchase
                        </span>
                      </div>
                    </div>
                    <div className="flex text-yellow-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className={`h-4 w-4 ${s <= review.rating ? "fill-current" : "text-gray-600"}`} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-2">
                    "{review.comment}"
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {review.product}
                    </span>
                    <span className="text-xs text-gray-500">· {review.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Submit Review */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl border border-white/10 bg-dark-800 sticky top-24">
                <h3 className="text-lg font-semibold text-white mb-6">Leave a Review</h3>
                <p className="text-sm text-gray-400 mb-6">
                  Only verified customers can leave reviews. Share your experience with our community.
                </p>

                <form className="space-y-6">
                  <div className="space-y-3">
                    <Label>Your Rating</Label>
                    <div className="flex flex-row-reverse">
                      {[5, 4, 3, 2, 1].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setRating(s)}
                          className={cn(
                            "text-2xl transition-colors",
                            rating >= s ? "text-yellow-500" : "text-gray-600 hover:text-yellow-400"
                          )}
                        >
                          <Star className="h-6 w-6" />
                        </button>
                      ))}
                    </div>
                    <p className={`text-xs ${rating > 0 ? "text-green-400" : "text-gray-500"}`}>
                      {rating > 0 ? `${rating} star${rating > 1 ? "s" : ""} selected` : "Please select a rating"}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Product Purchased</Label>
                    <Input defaultValue="Premium Police MDT System" disabled />
                  </div>

                  <div className="space-y-2">
                    <Label>Your Review</Label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={4}
                      placeholder="Share your experience..."
                      className="w-full rounded-lg border border-white/20 bg-dark-900 px-3 py-2 text-white focus:outline-none focus:border-accent-500"
                    />
                  </div>

                  <Button
                    type="button"
                    disabled={!rating || !comment}
                    className={cn(
                      "w-full py-3 font-semibold transition-all",
                      rating && comment
                        ? "premium-gradient shadow-lg shadow-accent/25 hover:shadow-accent/40"
                        : "bg-white/10 text-gray-500 border border-white/10 hover:bg-white/5"
                    )}
                  >
                    Submit Review
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-xs text-gray-500 text-center mb-4">
                    By submitting a review, you agree to our Terms of Service.
                  </p>
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                    <MessageSquare className="h-3 w-3" />
                    <span>Reviews are moderated before publishing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
