export type TestimonialItem = {
    quote: string;
    /** Bron of naam, bijvoorbeeld "Reformatorisch Dagblad" of "Aviv Shir-On, Ambassadeur van Israël". */
    by: string;
};

export type OrganismTestimonialsProps = {
    reviews: readonly TestimonialItem[];
    /** Beeld links in het blok, het boek. */
    image: string;
    imageAlt: string;
};
