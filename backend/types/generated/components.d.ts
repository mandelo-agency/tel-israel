import type { Schema, Struct } from '@strapi/strapi';

export interface FooterLinkColumn extends Struct.ComponentSchema {
  collectionName: 'components_footer_link_columns';
  info: {
    description: 'A column of links with a heading, e.g. "Ontdek" or "Installaties".';
    displayName: 'Link column';
    icon: 'bulletList';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    links: Schema.Attribute.Component<'shared.link', true>;
  };
}

export interface FooterSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_links';
  info: {
    description: 'A social profile. Pick the platform; the site draws the matching icon.';
    displayName: 'Social link';
    icon: 'earth';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['facebook', 'linkedin', 'instagram', 'youtube', 'x']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface FooterVacancyCard extends Struct.ComponentSchema {
  collectionName: 'components_footer_vacancy_cards';
  info: {
    description: 'White card on the right of the footer: photo, short title and a link (e.g. to the vacancies page).';
    displayName: 'Vacancy card';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    link: Schema.Attribute.Component<'shared.link', false> &
      Schema.Attribute.Required;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface HerosHeroImage extends Struct.ComponentSchema {
  collectionName: 'components_heros_hero_images';
  info: {
    description: 'Full-width photo with a large heading, short text, up to 2 buttons and optionally the review score.';
    displayName: 'Hero met afbeelding';
    icon: 'picture';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.link', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
    heading: Schema.Attribute.Text & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    showReviewScore: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    text: Schema.Attribute.Text;
  };
}

export interface LandingBenefit extends Struct.ComponentSchema {
  collectionName: 'components_landing_benefits';
  info: {
    description: "Een gekleurde kaart in 'Over het boek'. Het nummer (01, 02, ...) komt automatisch.";
    displayName: 'Benefit';
    icon: 'star';
  };
  attributes: {
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LandingExample extends Struct.ComponentSchema {
  collectionName: 'components_landing_examples';
  info: {
    description: "Een pagina uit het boek, als kaart in de stapel onder 'Voorbeelden'.";
    displayName: 'Example page';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface LandingReview extends Struct.ComponentSchema {
  collectionName: 'components_landing_reviews';
  info: {
    description: 'Een recensie in de slider, met de bron eronder.';
    displayName: 'Review';
    icon: 'information';
  };
  attributes: {
    by: Schema.Attribute.String & Schema.Attribute.Required;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface LandingSectionHeading extends Struct.ComponentSchema {
  collectionName: 'components_landing_section_headings';
  info: {
    description: 'Kleine label (pil) boven een sectie, met de kop van die sectie eronder.';
    displayName: 'Section heading';
    icon: 'align-left';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LandingSpec extends Struct.ComponentSchema {
  collectionName: 'components_landing_specs';
  info: {
    description: "Een regel in de tabel 'Wat je moet weten'. De prijzen staan niet hier, maar bij de bestelprijzen.";
    displayName: 'Spec';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface LandingVideo extends Struct.ComponentSchema {
  collectionName: 'components_landing_videos';
  info: {
    description: 'Een slide in de video-slider. Vul een Vimeo-ID of een Facebook-link in.';
    displayName: 'Video';
    icon: 'play';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    eyebrow: Schema.Attribute.String;
    facebookUrl: Schema.Attribute.String;
    headline: Schema.Attribute.String & Schema.Attribute.Required;
    poster: Schema.Attribute.Media<'images'>;
    vimeoId: Schema.Attribute.String;
  };
}

export interface NavigationDropdown extends Struct.ComponentSchema {
  collectionName: 'components_navigation_dropdowns';
  info: {
    description: 'A menu item that opens a panel of cards. Product: cut-out image on a grey card. Photo: full photo with a tag.';
    displayName: 'Dropdown with cards';
    icon: 'apps';
  };
  attributes: {
    cards: Schema.Attribute.Component<'navigation.dropdown-card', true>;
    cardStyle: Schema.Attribute.Enumeration<['Product', 'Photo']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Product'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface NavigationDropdownCard extends Struct.ComponentSchema {
  collectionName: 'components_navigation_dropdown_cards';
  info: {
    description: 'One card in a dropdown: image, title (a new line in the title is kept), link, and a tag for Photo cards.';
    displayName: 'Dropdown card';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.Text & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAccordionImage extends Struct.ComponentSchema {
  collectionName: 'components_sections_accordion_images';
  info: {
    description: 'Heading, a large image (optionally with the review score) and an accordion next to it.';
    displayName: 'Uitklaplijst met afbeelding';
    icon: 'bulletList';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    items: Schema.Attribute.Component<'shared.accordion-item', true>;
    showReviewScore: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface SectionsBrandSlider extends Struct.ComponentSchema {
  collectionName: 'components_sections_brand_sliders';
  info: {
    description: 'Heading, slider of brand cards (each opens a popup) and a button below, e.g. "Merken waarmee we werken".';
    displayName: 'Merken-slider';
    icon: 'slideshow';
  };
  attributes: {
    brands: Schema.Attribute.Relation<'oneToMany', 'api::brand.brand'>;
    button: Schema.Attribute.Component<'shared.link', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_card_grids';
  info: {
    description: 'Heading with a row of cards (image, title, text), e.g. "Onze installaties".';
    displayName: 'Kaarten-grid';
    icon: 'apps';
  };
  attributes: {
    cards: Schema.Attribute.Component<'shared.card', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: 'Hero section block: heading, optional subheading, optional image, optional rich-text body. Used in the Page blocks dynamic zone.';
    displayName: 'Hero';
    icon: 'layout';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subheading: Schema.Attribute.Text;
  };
}

export interface SectionsIntro extends Struct.ComponentSchema {
  collectionName: 'components_sections_intros';
  info: {
    description: 'Eyebrow, large intro text, body text, buttons, an image and a list of USPs with check icons.';
    displayName: "Introductie met USP's";
    icon: 'information';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.link', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
    eyebrow: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    intro: Schema.Attribute.Text & Schema.Attribute.Required;
    text: Schema.Attribute.Text;
    usps: Schema.Attribute.Component<'shared.usp', true>;
  };
}

export interface SectionsProjectSlider extends Struct.ComponentSchema {
  collectionName: 'components_sections_project_sliders';
  info: {
    description: 'Heading with a button next to it and a row of project cards, e.g. "Onze installaties in de praktijk".';
    displayName: 'Projecten-slider';
    icon: 'slideshow';
  };
  attributes: {
    button: Schema.Attribute.Component<'shared.link', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    projects: Schema.Attribute.Relation<'oneToMany', 'api::project.project'>;
  };
}

export interface SectionsRichText extends Struct.ComponentSchema {
  collectionName: 'components_sections_rich_texts';
  info: {
    description: "Formatted prose section (headings, bold, italic, links, lists, quotes). Uses Strapi's Blocks editor. Used in the Page blocks dynamic zone.";
    displayName: 'Rich Text';
    icon: 'align-left';
  };
  attributes: {
    content: Schema.Attribute.Blocks;
  };
}

export interface SectionsTextBackground extends Struct.ComponentSchema {
  collectionName: 'components_sections_text_backgrounds';
  info: {
    description: 'Full-width background photo with a white text panel: heading, text and one button.';
    displayName: 'Tekst op achtergrondafbeelding';
    icon: 'landscape';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'> &
      Schema.Attribute.Required;
    button: Schema.Attribute.Component<'shared.link', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    text: Schema.Attribute.Text;
  };
}

export interface SectionsTextImagePanel extends Struct.ComponentSchema {
  collectionName: 'components_sections_text_image_panels';
  info: {
    description: 'Text on a dark panel next to an image. Image left or right, optional logo, rich text and buttons.';
    displayName: 'Tekst en afbeelding in vlak';
    icon: 'layout';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'shared.link', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 2;
        },
        number
      >;
    content: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    imagePosition: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'right'>;
    logo: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedAccordionItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_accordion_items';
  info: {
    description: 'One item of an accordion: title, text that shows when it opens, optional link.';
    displayName: 'Uitklapitem';
    icon: 'arrowDown';
  };
  attributes: {
    link: Schema.Attribute.Component<'shared.link', false>;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedCard extends Struct.ComponentSchema {
  collectionName: 'components_shared_cards';
  info: {
    description: 'One card: image, title, short text and where the whole card links to.';
    displayName: 'Kaart';
    icon: 'picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    description: 'Reusable link or button: a label and where it goes (a path on this site or a full URL).';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedReviewScore extends Struct.ComponentSchema {
  collectionName: 'components_shared_review_scores';
  info: {
    description: 'Average review score and number of reviews, with an optional link to the reviews.';
    displayName: 'Reviewscore';
    icon: 'star';
  };
  attributes: {
    count: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    link: Schema.Attribute.Component<'shared.link', false>;
    score: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 10;
          min: 0;
        },
        number
      >;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Reusable SEO/metadata block. Embed in any page content type. Feeds Next generateMetadata (title, description, OG/Twitter, canonical, robots).';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    ogImage: Schema.Attribute.Media<'images'>;
    preventIndexing: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedUsp extends Struct.ComponentSchema {
  collectionName: 'components_shared_usps';
  info: {
    description: 'One short selling point, shown after a fixed check icon.';
    displayName: 'USP';
    icon: 'check';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'footer.link-column': FooterLinkColumn;
      'footer.social-link': FooterSocialLink;
      'footer.vacancy-card': FooterVacancyCard;
      'heros.hero-image': HerosHeroImage;
      'landing.benefit': LandingBenefit;
      'landing.example': LandingExample;
      'landing.review': LandingReview;
      'landing.section-heading': LandingSectionHeading;
      'landing.spec': LandingSpec;
      'landing.video': LandingVideo;
      'navigation.dropdown': NavigationDropdown;
      'navigation.dropdown-card': NavigationDropdownCard;
      'sections.accordion-image': SectionsAccordionImage;
      'sections.brand-slider': SectionsBrandSlider;
      'sections.card-grid': SectionsCardGrid;
      'sections.hero': SectionsHero;
      'sections.intro': SectionsIntro;
      'sections.project-slider': SectionsProjectSlider;
      'sections.rich-text': SectionsRichText;
      'sections.text-background': SectionsTextBackground;
      'sections.text-image-panel': SectionsTextImagePanel;
      'shared.accordion-item': SharedAccordionItem;
      'shared.card': SharedCard;
      'shared.link': SharedLink;
      'shared.review-score': SharedReviewScore;
      'shared.seo': SharedSeo;
      'shared.usp': SharedUsp;
    }
  }
}
