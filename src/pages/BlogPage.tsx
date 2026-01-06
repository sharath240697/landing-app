import LibraryBlog from "../components/Blog/LibraryBlog";
import MainBlog from "../components/Blog/MainBlog";
import NonStickyNavAndFooter from "./layout/NonStickyNavAndFooter";

export default function BlogPage() {
    return (
        <NonStickyNavAndFooter>
            <MainBlog />
            <br />
            <LibraryBlog />
        </NonStickyNavAndFooter>
    )
}

