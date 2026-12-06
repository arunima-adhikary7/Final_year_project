import Header from "../components/header/header";
import RecommendationSection from "../components/recommendationsection/recommendationsection";
import Footer from "../components/footer/footer";

function Recommendations() {
  return (
    <>
      <Header />

      <RecommendationSection
        mood="happy"
        category="music"
      />

      <Footer />
    </>
  );
}

export default Recommendations;