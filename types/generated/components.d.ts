import type { Schema, Struct } from '@strapi/strapi';

export interface SharedAboutAndCsrEnquiry extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_and_csr_enquiries';
  info: {
    displayName: 'About & CSR Enquiry';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.Text;
  };
}

export interface SharedAboutAndCsrFirstComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_and_csr_first_components';
  info: {
    displayName: 'About & CSR First Component';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.Text;
    image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
  };
}

export interface SharedAboutAndCsrPartners extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_and_csr_partners';
  info: {
    displayName: 'About & CSR partners';
  };
  attributes: {
    description: Schema.Attribute.Text;
    logo: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedAboutAndCsrSecondComponent
  extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_and_csr_second_components';
  info: {
    displayName: 'About & CSR Second Component';
  };
  attributes: {
    additional_text: Schema.Attribute.Text;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link_for_additional_text: Schema.Attribute.String;
    quote: Schema.Attribute.Component<'shared.quote', false>;
    section_name: Schema.Attribute.String;
    title: Schema.Attribute.Text;
  };
}

export interface SharedAboutOurStory extends Struct.ComponentSchema {
  collectionName: 'components_shared_about_our_stories';
  info: {
    displayName: 'About Our Story';
  };
  attributes: {
    description: Schema.Attribute.Text;
    section_name: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'shared.quote', true>;
    title: Schema.Attribute.Text;
  };
}

export interface SharedBandFormat extends Struct.ComponentSchema {
  collectionName: 'components_shared_band_formats';
  info: {
    displayName: 'Band Format';
  };
  attributes: {
    band_types: Schema.Attribute.Relation<
      'oneToMany',
      'api::band-type.band-type'
    >;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedBandFormatSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_band_format_sections';
  info: {
    displayName: 'Band Format Section';
  };
  attributes: {
    ambiance_band: Schema.Attribute.Component<'shared.band-format', true>;
    heading: Schema.Attribute.Text;
    lineup_text: Schema.Attribute.Text;
    other_band: Schema.Attribute.Component<'shared.band-format', true>;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedBandOverview extends Struct.ComponentSchema {
  collectionName: 'components_shared_band_overviews';
  info: {
    displayName: 'Band overview';
  };
  attributes: {
    band_type: Schema.Attribute.Relation<
      'oneToOne',
      'api::band-type.band-type'
    >;
    button_text: Schema.Attribute.String;
    heading: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedBandSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_band_sections';
  info: {
    displayName: 'Band section';
  };
  attributes: {
    band_type: Schema.Attribute.Relation<
      'oneToOne',
      'api::band-type.band-type'
    >;
    heading: Schema.Attribute.Text;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedBookingProcessSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_booking_process_sections';
  info: {
    displayName: 'Booking Process Section';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
    steps: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      true
    >;
  };
}

export interface SharedCentredNote extends Struct.ComponentSchema {
  collectionName: 'components_shared_centred_notes';
  info: {
    displayName: 'Centred note';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    link_text: Schema.Attribute.String;
    link_url: Schema.Attribute.String;
  };
}

export interface SharedCircusBand extends Struct.ComponentSchema {
  collectionName: 'components_shared_circus_bands';
  info: {
    displayName: 'Circus band';
  };
  attributes: {
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedCircusSpec extends Struct.ComponentSchema {
  collectionName: 'components_shared_circus_specs';
  info: {
    displayName: 'Circus spec';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedCommonHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_heroes';
  info: {
    displayName: 'Common hero with image';
  };
  attributes: {
    additional_text: Schema.Attribute.Text;
    button_one_link: Schema.Attribute.String;
    button_one_text: Schema.Attribute.String;
    button_two_link: Schema.Attribute.String;
    button_two_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.Text;
    media: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedCommonHeroWithoutImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_common_hero_without_images';
  info: {
    displayName: 'Common hero without image';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.Text;
  };
}

export interface SharedConcertCredit extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_credits';
  info: {
    displayName: 'Concert credit';
  };
  attributes: {
    label: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface SharedConcertDebut extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_debuts';
  info: {
    displayName: 'Concert debut';
  };
  attributes: {
    credits: Schema.Attribute.Component<'shared.concert-credit', true>;
    description: Schema.Attribute.Text;
    edition: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    lead: Schema.Attribute.Text;
    tag: Schema.Attribute.String;
    venue: Schema.Attribute.String;
  };
}

export interface SharedConcertDetail extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_details';
  info: {
    displayName: 'Concert detail';
  };
  attributes: {
    credits: Schema.Attribute.Component<'shared.concert-credit', true>;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface SharedConcertEvent extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_events';
  info: {
    displayName: 'Concert event';
  };
  attributes: {
    date: Schema.Attribute.Date;
    description: Schema.Attribute.Text;
    details: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    ticket_link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedConcertFeature extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_features';
  info: {
    displayName: 'Concert feature';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    italic_note: Schema.Attribute.String;
    note: Schema.Attribute.String;
    poster_date: Schema.Attribute.Text;
    poster_logo: Schema.Attribute.Media<'images'>;
    section_name: Schema.Attribute.String;
    sub_heading: Schema.Attribute.String;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedConcertNav extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_navs';
  info: {
    displayName: 'Concert next link';
  };
  attributes: {
    label: Schema.Attribute.String;
    link: Schema.Attribute.String;
  };
}

export interface SharedConcertStage extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_stages';
  info: {
    displayName: 'Concert stage photo';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    logo: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedConcertStory extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_storys';
  info: {
    displayName: 'Concert story';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
    sub_heading: Schema.Attribute.Text;
  };
}

export interface SharedConcertUpcoming extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_upcomings';
  info: {
    displayName: 'Upcoming concerts';
  };
  attributes: {
    concerts: Schema.Attribute.Component<'shared.concert-event', true>;
    heading: Schema.Attribute.String;
  };
}

export interface SharedConcertVoices extends Struct.ComponentSchema {
  collectionName: 'components_shared_concert_voicess';
  info: {
    displayName: 'Concert voices';
  };
  attributes: {
    heading: Schema.Attribute.String;
    singers: Schema.Attribute.Relation<'oneToMany', 'api::singer.singer'>;
  };
}

export interface SharedEmceeRoleProfile extends Struct.ComponentSchema {
  collectionName: 'components_shared_emcee_role_profiles';
  info: {
    displayName: 'Emcee role profile';
  };
  attributes: {
    description: Schema.Attribute.Text;
    hero_image: Schema.Attribute.Media<'images'>;
    lead: Schema.Attribute.Text;
    live_sets: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    >;
    note: Schema.Attribute.String;
    portrait: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedEnsembleFormat extends Struct.ComponentSchema {
  collectionName: 'components_shared_ensemble_formats';
  info: {
    displayName: 'Ensemble format';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    points: Schema.Attribute.Component<'shared.text', true>;
    summary: Schema.Attribute.String;
    title: Schema.Attribute.String;
    youtube_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface SharedEnsembleIntro extends Struct.ComponentSchema {
  collectionName: 'components_shared_ensemble_intros';
  info: {
    displayName: 'Ensemble intro';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    hero_image: Schema.Attribute.Media<'images'>;
    section_name: Schema.Attribute.String;
    stat_label: Schema.Attribute.String;
    stat_unit: Schema.Attribute.String;
    stat_value: Schema.Attribute.String;
    stats_image: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedExperienceSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_experience_sections';
  info: {
    displayName: 'Experience Section';
  };
  attributes: {
    cover_image: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
    video_autoplay: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    youtube_link: Schema.Attribute.String;
  };
}

export interface SharedFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_sections';
  info: {
    displayName: 'Faq Section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    faqs: Schema.Attribute.Component<'shared.quote', true>;
    heading: Schema.Attribute.String;
    hide_question_text: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
    show_question_text: Schema.Attribute.String;
  };
}

export interface SharedFeatureImage extends Struct.ComponentSchema {
  collectionName: 'components_shared_feature_images';
  info: {
    displayName: 'Feature image';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
    quote: Schema.Attribute.Text;
  };
}

export interface SharedFeaturedEnsemble extends Struct.ComponentSchema {
  collectionName: 'components_shared_featured_ensembles';
  info: {
    displayName: 'Featured ensemble';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    chips: Schema.Attribute.Component<'shared.text', true>;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    section_name: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedHeadingSubHeadingAndRepeatedLine
  extends Struct.ComponentSchema {
  collectionName: 'components_shared_heading_sub_heading_and_repeated_lines';
  info: {
    displayName: 'Heading, sub heading and repeated line';
  };
  attributes: {
    heading: Schema.Attribute.String;
    lines: Schema.Attribute.Component<'shared.text', true>;
    sub_heading: Schema.Attribute.String;
  };
}

export interface SharedHero extends Struct.ComponentSchema {
  collectionName: 'components_shared_heroes';
  info: {
    displayName: 'hero';
  };
  attributes: {
    heading: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    video: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedImageOnly extends Struct.ComponentSchema {
  collectionName: 'components_shared_image_onlies';
  info: {
    displayName: 'Image Only';
  };
  attributes: {
    media: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedInstrumentalistEnsembleNote
  extends Struct.ComponentSchema {
  collectionName: 'components_shared_instrumentalist_ensemble_notes';
  info: {
    displayName: 'Instrumentalist ensemble note';
  };
  attributes: {
    link_text: Schema.Attribute.String;
    link_url: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface SharedInstrumentalistInstrument
  extends Struct.ComponentSchema {
  collectionName: 'components_shared_instrumentalist_instruments';
  info: {
    displayName: 'Instrumentalist instrument';
  };
  attributes: {
    instrument: Schema.Attribute.Enumeration<
      [
        'Violin',
        'Viola',
        'Cello',
        'Saxophone',
        'Flute',
        'Dizi',
        'Piano',
        'Keyboard',
        'Harp',
        'Guitar',
        'Bass',
        'Drums',
        'Percussion',
      ]
    > &
      Schema.Attribute.Required;
  };
}

export interface SharedMagicianOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_magician_options';
  info: {
    displayName: 'Magician option';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedMagicianPage extends Struct.ComponentSchema {
  collectionName: 'components_shared_magician_pages';
  info: {
    displayName: 'Magician page';
  };
  attributes: {
    also_consider_title: Schema.Attribute.String;
    back_link_text: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    file: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
  };
}

export interface SharedOccasion extends Struct.ComponentSchema {
  collectionName: 'components_shared_occasions';
  info: {
    displayName: 'Occasion';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
    tiles: Schema.Attribute.Component<'shared.tiles-with-link', true>;
  };
}

export interface SharedPageBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_page_banners';
  info: {
    displayName: 'Page banner';
  };
  attributes: {
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    main_text: Schema.Attribute.Text;
    sub_text: Schema.Attribute.String;
  };
}

export interface SharedRatingSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_rating_sections';
  info: {
    displayName: 'Rating Section';
  };
  attributes: {
    additional_items: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      true
    >;
    heading: Schema.Attribute.Text;
    performance_number: Schema.Attribute.String;
    performance_text: Schema.Attribute.String;
    review_numbers: Schema.Attribute.String;
    review_text: Schema.Attribute.String;
  };
}

export interface SharedRepertoireSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_repertoire_sections';
  info: {
    displayName: 'Repertoire section';
  };
  attributes: {
    bottom_line: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    indented_heading: Schema.Attribute.String;
    middle_line: Schema.Attribute.String;
    top_line: Schema.Attribute.String;
  };
}

export interface SharedReviewWidget extends Struct.ComponentSchema {
  collectionName: 'components_shared_review_widgets';
  info: {
    displayName: 'Review widget';
  };
  attributes: {
    embedsocial_ref: Schema.Attribute.String;
    tab: Schema.Attribute.Enumeration<
      ['All', 'Weddings', 'Corporate', 'Private Parties']
    >;
    tab_label: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSectionHeading extends Struct.ComponentSchema {
  collectionName: 'components_shared_section_headings';
  info: {
    displayName: 'Section heading';
  };
  attributes: {
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSingerHighlight extends Struct.ComponentSchema {
  collectionName: 'components_shared_singer_highlights';
  info: {
    displayName: 'Singer highlight';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedSingerReel extends Struct.ComponentSchema {
  collectionName: 'components_shared_singer_reels';
  info: {
    displayName: 'Singer reel';
  };
  attributes: {
    link: Schema.Attribute.String;
    poster: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSingersWithCategory extends Struct.ComponentSchema {
  collectionName: 'components_shared_singers_with_categories';
  info: {
    displayName: 'Singers with category';
  };
  attributes: {
    category: Schema.Attribute.String;
    singers: Schema.Attribute.Relation<'oneToMany', 'api::singer.singer'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface SharedStoryBanner extends Struct.ComponentSchema {
  collectionName: 'components_shared_story_banners';
  info: {
    displayName: 'Story banner';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images'>;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedSurpriseSingerScetion extends Struct.ComponentSchema {
  collectionName: 'components_shared_surprise_singer_scetions';
  info: {
    displayName: 'Surprise singer scetion';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
    singers: Schema.Attribute.Relation<'oneToMany', 'api::singer.singer'>;
  };
}

export interface SharedTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonials';
  info: {
    displayName: 'Testimonial';
  };
  attributes: {
    avatar: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String;
    quote: Schema.Attribute.Text;
    truncated: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SharedTestimonialSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonial_sections';
  info: {
    displayName: 'Testimonial section';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    decor: Schema.Attribute.Media<'images'>;
    heading: Schema.Attribute.String;
    testimonials: Schema.Attribute.Component<'shared.testimonial', true>;
  };
}

export interface SharedText extends Struct.ComponentSchema {
  collectionName: 'components_shared_texts';
  info: {
    displayName: 'Text';
  };
  attributes: {
    title: Schema.Attribute.String;
  };
}

export interface SharedTilesSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_tiles_sections';
  info: {
    displayName: 'Tiles section';
  };
  attributes: {
    additional_text: Schema.Attribute.String;
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    heading: Schema.Attribute.Text;
    image_tiles: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      true
    >;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedTilesWithLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_tiles_with_links';
  info: {
    displayName: 'Tiles with link';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedTimelineItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_timeline_items';
  info: {
    displayName: 'Timeline item';
  };
  attributes: {
    highlighted: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    subtitle: Schema.Attribute.String;
    time: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SharedTimelineSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_timeline_sections';
  info: {
    displayName: 'Timeline section';
  };
  attributes: {
    close_text: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    optional_sets: Schema.Attribute.Component<
      'shared.heading-sub-heading-and-repeated-line',
      false
    >;
    performance_sets: Schema.Attribute.Component<
      'shared.heading-sub-heading-and-repeated-line',
      false
    >;
    timeline: Schema.Attribute.Component<'shared.timeline-item', true>;
    tnc: Schema.Attribute.String;
  };
}

export interface SharedVideoFilterOption extends Struct.ComponentSchema {
  collectionName: 'components_shared_video_filter_options';
  info: {
    displayName: 'Video filter option';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedVideoGroup extends Struct.ComponentSchema {
  collectionName: 'components_shared_video_groups';
  info: {
    displayName: 'Video group';
  };
  attributes: {
    title: Schema.Attribute.String;
    youtube_videos: Schema.Attribute.Relation<
      'oneToMany',
      'api::youtube-video.youtube-video'
    >;
  };
}

export interface SharedVideoSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_video_sections';
  info: {
    displayName: 'Video section';
  };
  attributes: {
    description: Schema.Attribute.Text;
    groups: Schema.Attribute.Component<'shared.video-group', true>;
    heading: Schema.Attribute.String;
  };
}

export interface SharedWeddingPerkSection extends Struct.ComponentSchema {
  collectionName: 'components_shared_wedding_perk_sections';
  info: {
    displayName: 'Wedding Perk Section';
  };
  attributes: {
    button_link: Schema.Attribute.String;
    button_text: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    section_name: Schema.Attribute.String;
  };
}

export interface SharedWhatWeDo extends Struct.ComponentSchema {
  collectionName: 'components_shared_what_we_dos';
  info: {
    displayName: 'What we do';
  };
  attributes: {
    heading: Schema.Attribute.Text;
    section_name: Schema.Attribute.String;
    tiles: Schema.Attribute.Component<
      'shared.about-and-csr-first-component',
      true
    >;
  };
}

export interface SharedYoutubeWithCover extends Struct.ComponentSchema {
  collectionName: 'components_shared_youtube_with_covers';
  info: {
    displayName: 'Youtube with cover';
  };
  attributes: {
    cover: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    link: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'shared.about-and-csr-enquiry': SharedAboutAndCsrEnquiry;
      'shared.about-and-csr-first-component': SharedAboutAndCsrFirstComponent;
      'shared.about-and-csr-partners': SharedAboutAndCsrPartners;
      'shared.about-and-csr-second-component': SharedAboutAndCsrSecondComponent;
      'shared.about-our-story': SharedAboutOurStory;
      'shared.band-format': SharedBandFormat;
      'shared.band-format-section': SharedBandFormatSection;
      'shared.band-overview': SharedBandOverview;
      'shared.band-section': SharedBandSection;
      'shared.booking-process-section': SharedBookingProcessSection;
      'shared.centred-note': SharedCentredNote;
      'shared.circus-band': SharedCircusBand;
      'shared.circus-spec': SharedCircusSpec;
      'shared.common-hero': SharedCommonHero;
      'shared.common-hero-without-image': SharedCommonHeroWithoutImage;
      'shared.concert-credit': SharedConcertCredit;
      'shared.concert-debut': SharedConcertDebut;
      'shared.concert-detail': SharedConcertDetail;
      'shared.concert-event': SharedConcertEvent;
      'shared.concert-feature': SharedConcertFeature;
      'shared.concert-nav': SharedConcertNav;
      'shared.concert-stage': SharedConcertStage;
      'shared.concert-story': SharedConcertStory;
      'shared.concert-upcoming': SharedConcertUpcoming;
      'shared.concert-voices': SharedConcertVoices;
      'shared.emcee-role-profile': SharedEmceeRoleProfile;
      'shared.ensemble-format': SharedEnsembleFormat;
      'shared.ensemble-intro': SharedEnsembleIntro;
      'shared.experience-section': SharedExperienceSection;
      'shared.faq-section': SharedFaqSection;
      'shared.feature-image': SharedFeatureImage;
      'shared.featured-ensemble': SharedFeaturedEnsemble;
      'shared.heading-sub-heading-and-repeated-line': SharedHeadingSubHeadingAndRepeatedLine;
      'shared.hero': SharedHero;
      'shared.image-only': SharedImageOnly;
      'shared.instrumentalist-ensemble-note': SharedInstrumentalistEnsembleNote;
      'shared.instrumentalist-instrument': SharedInstrumentalistInstrument;
      'shared.magician-option': SharedMagicianOption;
      'shared.magician-page': SharedMagicianPage;
      'shared.media': SharedMedia;
      'shared.occasion': SharedOccasion;
      'shared.page-banner': SharedPageBanner;
      'shared.quote': SharedQuote;
      'shared.rating-section': SharedRatingSection;
      'shared.repertoire-section': SharedRepertoireSection;
      'shared.review-widget': SharedReviewWidget;
      'shared.rich-text': SharedRichText;
      'shared.section-heading': SharedSectionHeading;
      'shared.seo': SharedSeo;
      'shared.singer-highlight': SharedSingerHighlight;
      'shared.singer-reel': SharedSingerReel;
      'shared.singers-with-category': SharedSingersWithCategory;
      'shared.slider': SharedSlider;
      'shared.story-banner': SharedStoryBanner;
      'shared.surprise-singer-scetion': SharedSurpriseSingerScetion;
      'shared.testimonial': SharedTestimonial;
      'shared.testimonial-section': SharedTestimonialSection;
      'shared.text': SharedText;
      'shared.tiles-section': SharedTilesSection;
      'shared.tiles-with-link': SharedTilesWithLink;
      'shared.timeline-item': SharedTimelineItem;
      'shared.timeline-section': SharedTimelineSection;
      'shared.video-filter-option': SharedVideoFilterOption;
      'shared.video-group': SharedVideoGroup;
      'shared.video-section': SharedVideoSection;
      'shared.wedding-perk-section': SharedWeddingPerkSection;
      'shared.what-we-do': SharedWhatWeDo;
      'shared.youtube-with-cover': SharedYoutubeWithCover;
    }
  }
}
