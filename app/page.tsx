import { articles } from "@/data/articles";
import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import FeaturedArticle from "@/components/home/FeaturedArticle";
import AIRiskAssessment from "@/components/home/AIRiskAssessment";
import BlogSection from "@/components/home/BlogSection";
import Testimonials from "@/components/home/Testimonials";

export default function HomePage() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const blogArticles = articles.filter((a) => !a.featured);

  return (
    <>
      <HeroSection />
      <StatsBar />
      <FeaturedArticle article={featured} />
      <AIRiskAssessment />
      <BlogSection articles={blogArticles} />
      <Testimonials />
    </>
  );
}
