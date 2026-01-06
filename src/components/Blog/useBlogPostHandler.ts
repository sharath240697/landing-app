import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { CarouselCardDetails_t } from "../Card/CarousalCard/CarouselCardTypes";


export function useBlogPostHandler(cards: CarouselCardDetails_t[]) {
    const urlParam = new URLSearchParams(window.location.search);
    const [isOpen, setIsOpen] = useState(true);
    const navigate = useNavigate();
    const [modelPost, setModelPost] = useState<CarouselCardDetails_t | undefined>(undefined);

    useEffect(() => {
        if (urlParam.get("id") && !modelPost) {
            const redirectedPost = cards.filter(card => card.groupId + "_" + card.id === urlParam.get("id"))
            redirectedPost.length === 1 ? setModelPost(redirectedPost[0]) : setModelPost(undefined)
        }
    }, [modelPost])
    function handleClick(id: string) {
        setIsOpen(true)
        const selectedPost = cards.filter(card => card.groupId + "_" + card.id === id)
        setModelPost(selectedPost.length == 1 ? selectedPost[0] : undefined)
    }
    function onClose(redirectId?: string) {
        setIsOpen(false);
        setModelPost(undefined);
        navigate(redirectId ? `/blog#${redirectId}` : "/blog");
    }
    return {
        modelPost, isOpen, handleClick, onClose
    }
}

