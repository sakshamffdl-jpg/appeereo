<?php
/**
 * Starter Page & Post Definitions using Native WordPress Gutenberg Blocks.
 * Every block uses standard core markup so users can edit text, images, and buttons visually in WP Admin.
 *
 * @package Appeereo_Astra_Child
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Return structured definitions for all 6 starter pages.
 *
 * @return array
 */
function appeereo_get_starter_pages_data() {
	$home_url     = esc_url( home_url( '/' ) );
	$about_url    = esc_url( home_url( '/about-us/' ) );
	$services_url = esc_url( home_url( '/services/' ) );
	$work_url     = esc_url( home_url( '/our-work/' ) );
	$blog_url     = esc_url( home_url( '/blog/' ) );
	$contact_url  = esc_url( home_url( '/contact-us/' ) );

	return array(
		'home'       => array(
			'title'   => 'Home',
			'slug'    => 'home',
			'content' => <<<HTML
<!-- wp:group {"align":"full","className":"ap-hero","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-hero">
<!-- wp:columns {"verticalAlignment":"center","style":{"spacing":{"blockGap":{"top":"36px","left":"48px"}}}} -->
<div class="wp-block-columns are-vertically-aligned-center">
<!-- wp:column {"verticalAlignment":"center","width":"54%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:54%">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">Digital Marketing Agency</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Digital Growth, Engineered Simply.</h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"ap-hero-sub"} -->
<p class="ap-hero-sub">Appeereo Marketing helps ambitious brands stand out, attract qualified leads, and convert attention into measurable revenue through SEO, social media, paid advertising, branding, graphic design, and fast websites.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons {"style":{"spacing":{"margin":{"top":"24px"}}}} -->
<div class="wp-block-buttons" style="margin-top:24px">
<!-- wp:button {"className":"ap-btn-primary"} -->
<div class="wp-block-button ap-btn-primary"><a class="wp-block-button__link wp-element-button" href="{$contact_url}">Start a Project</a></div>
<!-- /wp:button -->

<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="{$work_url}" style="border-color:rgba(255,255,255,0.35);color:#ffffff">View Our Work</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->

<!-- wp:html -->
<div class="ap-stat-strip">
  <div>
    <div class="ap-stat-value">120+</div>
    <div class="ap-stat-label">Brands Scaled</div>
  </div>
  <div>
    <div class="ap-stat-value">4.2x</div>
    <div class="ap-stat-label">Average Ad ROAS</div>
  </div>
  <div>
    <div class="ap-stat-value">98%</div>
    <div class="ap-stat-label">Client Retention</div>
  </div>
</div>
<!-- /wp:html -->
</div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"46%"} -->
<div class="wp-block-column is-vertically-aligned-center" style="flex-basis:46%">
<!-- wp:image {"sizeSlug":"large","className":"ap-hero-media"} -->
<figure class="wp-block-image size-large ap-hero-media"><img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&amp;fit=crop&amp;w=1100&amp;q=80" alt="Appeereo digital marketing strategists reviewing campaign growth metrics"/></figure>
<!-- /wp:image -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section--compact","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section--compact">
<!-- wp:html -->
<div class="ap-pill-row">
  <span>SEO</span>
  <span>Social Media Marketing</span>
  <span>Paid Advertising</span>
  <span>Branding</span>
  <span>Graphic Design</span>
  <span>Website Development</span>
</div>
<!-- /wp:html -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:group {"className":"ap-section-header has-text-align-center ap-reveal"} -->
<div class="wp-block-group ap-section-header has-text-align-center ap-reveal">
<!-- wp:paragraph {"align":"center","className":"ap-eyebrow"} -->
<p class="has-text-align-center ap-eyebrow">Our Services</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Focused Services That Drive Real Pipeline</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"align":"center","className":"ap-muted"} -->
<p class="has-text-align-center ap-muted">No bloated retainers or vanity metrics. Every engagement is structured around visibility, conversion, and brand trust.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">01</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">SEO</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Capture high-intent organic traffic with clean technical SEO, semantic topic hubs, and authoritative on-page optimization.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$services_url}#seo">Explore SEO →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">02</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Social Media Marketing</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Build an unmistakable brand voice with consistent content calendars, short-form reels, and active community engagement.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$services_url}#social-media">Explore Social Media →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">03</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Paid Advertising</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Scale profitable customer acquisition across Google Search, Meta, and LinkedIn with disciplined creative testing.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$services_url}#paid-advertising">Explore Paid Ads →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"},"margin":{"top":"24px"}}}} -->
<div class="wp-block-columns" style="margin-top:24px">
<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">04</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Branding</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Distinctive brand strategy, positioning, voice, and guidelines that make your company trusted and memorable.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$services_url}#branding">Explore Branding →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">05</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Graphic Design</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Clean, high-converting campaign creatives, social templates, pitch decks, and marketing collateral tailored to your brand.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$services_url}#graphic-design">Explore Graphic Design →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">06</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Website Development</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Fast, mobile-first WordPress &amp; Astra websites built for Core Web Vitals, accessibility, easy editing, and lead conversion.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$services_url}#website-development">Explore Web Development →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--white","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--white">
<!-- wp:columns {"verticalAlignment":"center","style":{"spacing":{"blockGap":{"top":"36px","left":"48px"}}}} -->
<div class="wp-block-columns are-vertically-aligned-center">
<!-- wp:column {"verticalAlignment":"center","width":"48%","className":"ap-reveal"} -->
<div class="wp-block-column is-vertically-aligned-center ap-reveal" style="flex-basis:48%">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&amp;fit=crop&amp;w=1000&amp;q=80" alt="Appeereo creative and marketing team collaborating in studio" style="border-radius:16px"/></figure>
<!-- /wp:image -->
</div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center","width":"52%","className":"ap-reveal"} -->
<div class="wp-block-column is-vertically-aligned-center ap-reveal" style="flex-basis:52%">
<!-- wp:paragraph {"className":"ap-eyebrow"} -->
<p class="ap-eyebrow">About Appeereo</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Strategy First. Vanity Metrics Never.</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Appeereo is a modern digital marketing partner built for founders and marketing leaders who value clarity over noise. We combine sharp creative direction with disciplined analytics so every rupee invested works harder.</p>
<!-- /wp:paragraph -->

<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li><strong>Transparent Reporting:</strong> Clear monthly KPIs tied to leads, pipeline, and revenue.</li>
<li><strong>Senior-Led Execution:</strong> Work directly with strategists, designers, and media buyers.</li>
<li><strong>Speed &amp; Simplicity:</strong> Fast launch cycles without endless agency layers.</li>
</ul>
<!-- /wp:list -->

<!-- wp:buttons {"style":{"spacing":{"margin":{"top":"24px"}}}} -->
<div class="wp-block-buttons" style="margin-top:24px">
<!-- wp:button {"className":"ap-btn-primary"} -->
<div class="wp-block-button ap-btn-primary"><a class="wp-block-button__link wp-element-button" href="{$about_url}">More About Us</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-dark-section","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-dark-section">
<!-- wp:group {"className":"ap-section-header ap-reveal"} -->
<div class="wp-block-group ap-section-header ap-reveal">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">Our Work</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Selected Client Outcomes</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Real brands we have helped reposition, launch, and scale across B2B SaaS, FinTech, and D2C commerce.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-case-card ap-reveal"} -->
<div class="wp-block-column ap-case-card ap-reveal">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Apex Dynamics SaaS growth dashboard"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">B2B SaaS • SEO &amp; Web</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Apex Dynamics</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">+240%</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Increase in organic demo requests within 4 months following a site rebuild and 40-keyword SEO architecture.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-case-card ap-reveal"} -->
<div class="wp-block-column ap-case-card ap-reveal">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Luminary Studio D2C product showcase"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">D2C Retail • Paid Social</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Luminary Studio</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">4.8x ROAS</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Sustained return on ad spend while reducing acquisition costs by 38% via structured creative testing.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-case-card ap-reveal"} -->
<div class="wp-block-column ap-case-card ap-reveal">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="NovaWave Tech institutional launch campaign"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">FinTech • Brand &amp; Launch</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">NovaWave Tech</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">1.2M+ Reach</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Targeted institutional launch impressions ahead of an oversubscribed Series A funding round.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->

<!-- wp:buttons {"style":{"spacing":{"margin":{"top":"32px"}}}} -->
<div class="wp-block-buttons" style="margin-top:32px">
<!-- wp:button {"className":"ap-btn-primary"} -->
<div class="wp-block-button ap-btn-primary"><a class="wp-block-button__link wp-element-button" href="{$work_url}">Explore All Case Studies</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--white","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--white">
<!-- wp:group {"className":"ap-section-header has-text-align-center ap-reveal"} -->
<div class="wp-block-group ap-section-header has-text-align-center ap-reveal">
<!-- wp:paragraph {"align":"center","className":"ap-eyebrow"} -->
<p class="has-text-align-center ap-eyebrow">How We Work</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">A Clear 4-Step Growth Process</h2>
<!-- /wp:heading -->
</div>
<!-- /wp:group -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-step-num"} -->
<p class="ap-step-num">1</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":4} -->
<h4 class="wp-block-heading">Audit &amp; Discovery</h4>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">We review your website, competitors, ad accounts, and customer journey to pinpoint quick wins.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-step-num"} -->
<p class="ap-step-num">2</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":4} -->
<h4 class="wp-block-heading">Focused Roadmap</h4>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">You receive a clear 90-day plan prioritizing the channels most likely to generate qualified pipeline.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-step-num"} -->
<p class="ap-step-num">3</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":4} -->
<h4 class="wp-block-heading">Creative &amp; Launch</h4>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Our team builds your pages, tracking, content, and campaigns with fast turnaround and clean QA.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card ap-reveal"} -->
<div class="wp-block-column ap-card ap-reveal">
<!-- wp:paragraph {"className":"ap-step-num"} -->
<p class="ap-step-num">4</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":4} -->
<h4 class="wp-block-heading">Measure &amp; Scale</h4>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Weekly optimization and transparent reporting ensure winning campaigns scale profitably.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:group {"className":"ap-section-header has-text-align-center ap-reveal"} -->
<div class="wp-block-group ap-section-header has-text-align-center ap-reveal">
<!-- wp:paragraph {"align":"center","className":"ap-eyebrow"} -->
<p class="has-text-align-center ap-eyebrow">Latest Insights</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">From the Appeereo Blog</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"align":"center","className":"ap-muted"} -->
<p class="has-text-align-center ap-muted">Practical guides on SEO, paid acquisition, brand positioning, and fast web architecture.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:latest-posts {"postsToShow":3,"displayPostContent":true,"excerptLength":20,"displayPostDate":true,"displayFeaturedImage":true,"featuredImageSizeSlug":"medium_large","className":"ap-blog-grid ap-reveal"} /-->

<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"32px"}}}} -->
<div class="wp-block-buttons" style="margin-top:32px">
<!-- wp:button {"className":"is-style-outline"} -->
<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="{$blog_url}">Read All Articles</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--blue","layout":{"type":"constrained","contentSize":"900px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--blue">
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Ready to Make Your Brand Impossible to Ignore?</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center">Book a free 30-minute strategy call with Appeereo and get a tailored growth plan for your business.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"24px"}}}} -->
<div class="wp-block-buttons" style="margin-top:24px">
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="{$contact_url}" style="background-color:#ffffff;color:#0B63CE">Get Your Free Growth Audit</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
HTML
		),

		'about-us'   => array(
			'title'   => 'About Us',
			'slug'    => 'about-us',
			'content' => <<<HTML
<!-- wp:group {"align":"full","className":"ap-hero","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-hero">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">About Appeereo</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">A Growth-Focused Digital Agency Built on Clarity and Craft.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-hero-sub"} -->
<p class="ap-hero-sub">We partner with ambitious startups, D2C brands, and B2B leaders to turn fragmented marketing into a predictable revenue engine.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--white","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--white">
<!-- wp:columns {"verticalAlignment":"center","style":{"spacing":{"blockGap":{"top":"36px","left":"48px"}}}} -->
<div class="wp-block-columns are-vertically-aligned-center">
<!-- wp:column {"width":"50%"} -->
<div class="wp-block-column" style="flex-basis:50%">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&amp;fit=crop&amp;w=1000&amp;q=80" alt="Appeereo leadership workshop and digital strategy planning" style="border-radius:16px"/></figure>
<!-- /wp:image -->
</div>
<!-- /wp:column -->

<!-- wp:column {"width":"50%"} -->
<div class="wp-block-column" style="flex-basis:50%">
<!-- wp:paragraph {"className":"ap-eyebrow"} -->
<p class="ap-eyebrow">Our Story</p>
<!-- /wp:paragraph -->
<!-- wp:heading -->
<h2 class="wp-block-heading">Why We Built Appeereo Marketing</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Too many businesses waste budgets on disconnected freelancers or slow legacy agencies that deliver pretty decks instead of pipeline. Appeereo bridges creative branding, technical SEO, paid acquisition, and web engineering under one agile roof.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Operating from our Rajasthan &amp; Delhi NCR hub and serving clients globally, our focus stays simple: make your brand impossible to ignore and easy to buy from.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:group {"className":"ap-section-header has-text-align-center"} -->
<div class="wp-block-group ap-section-header has-text-align-center">
<!-- wp:paragraph {"align":"center","className":"ap-eyebrow"} -->
<p class="has-text-align-center ap-eyebrow">Our Values</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">How We Partner With Every Client</h2>
<!-- /wp:heading -->
</div>
<!-- /wp:group -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card">
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Commercial Clarity</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Every campaign begins with your unit economics, customer objections, and revenue targets—not guesswork.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card">
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Lightweight Speed</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">From sub-second websites to rapid creative testing sprints, speed is our unfair competitive advantage.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card">
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Radical Ownership</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">We act like your in-house growth team—proactive, honest about what works, and accountable to results.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--blue","layout":{"type":"constrained","contentSize":"900px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--blue">
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Let’s Build Something Remarkable Together</h2>
<!-- /wp:heading -->
<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"20px"}}}} -->
<div class="wp-block-buttons" style="margin-top:20px">
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="{$contact_url}" style="background-color:#ffffff;color:#0B63CE">Talk With Our Team</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
HTML
		),

		'services'   => array(
			'title'   => 'Services',
			'slug'    => 'services',
			'content' => <<<HTML
<!-- wp:group {"align":"full","className":"ap-hero","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-hero">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">What We Do</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Full-Funnel Digital Marketing &amp; Web Services.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-hero-sub"} -->
<p class="ap-hero-sub">Modular growth services designed to elevate your visibility, sharpen your positioning, and convert high-intent traffic.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card" id="seo">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">01</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">SEO</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Turn organic search into your most dependable acquisition channel with clean structure and authority.</p>
<!-- /wp:paragraph -->
<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li>Technical SEO &amp; Core Web Vitals</li>
<li>Keyword &amp; Topic Cluster Architecture</li>
<li>On-Page Optimization &amp; Local SEO</li>
</ul>
<!-- /wp:list -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$contact_url}">Get an SEO Audit →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card" id="social-media">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">02</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Social Media Marketing</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Consistent content systems and community management that turn followers into loyal customers.</p>
<!-- /wp:paragraph -->
<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li>Monthly Content Calendars &amp; Copywriting</li>
<li>Short-Form Reels &amp; Video Storytelling</li>
<li>Instagram, LinkedIn &amp; Community Growth</li>
</ul>
<!-- /wp:list -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$contact_url}">Grow Your Socials →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card" id="paid-advertising">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">03</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Paid Advertising</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Precision campaigns across Google, Meta, and LinkedIn engineered for measurable ROAS.</p>
<!-- /wp:paragraph -->
<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li>Google Search &amp; Performance Max</li>
<li>Meta &amp; LinkedIn Ad Creative Testing</li>
<li>Conversion Tracking &amp; Funnel Reporting</li>
</ul>
<!-- /wp:list -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$contact_url}">Launch Paid Campaigns →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"},"margin":{"top":"24px"}}}} -->
<div class="wp-block-columns" style="margin-top:24px">
<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card" id="branding">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">04</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Branding</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Strategic positioning and cohesive brand identity systems that build instant market trust.</p>
<!-- /wp:paragraph -->
<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li>Brand Positioning &amp; Messaging Voice</li>
<li>Logo Systems, Typography &amp; Color Palette</li>
<li>Comprehensive Brand Guidelines</li>
</ul>
<!-- /wp:list -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$contact_url}">Build Your Brand →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card" id="graphic-design">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">05</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Graphic Design</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Purpose-built visuals that elevate your digital campaigns, sales collateral, and social feeds.</p>
<!-- /wp:paragraph -->
<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li>Social Media Carousels &amp; Ad Creatives</li>
<li>Pitch Decks, Brochures &amp; Packaging</li>
<li>Custom Brand Graphics &amp; Banners</li>
</ul>
<!-- /wp:list -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$contact_url}">Request Design Support →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-card"} -->
<div class="wp-block-column ap-card" id="website-development">
<!-- wp:paragraph {"className":"ap-icon-badge"} -->
<p class="ap-icon-badge">06</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Website Development</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">Clean, responsive WordPress &amp; Astra websites engineered for speed, SEO, and effortless editing.</p>
<!-- /wp:paragraph -->
<!-- wp:list {"className":"ap-list-clean"} -->
<ul class="wp-block-list ap-list-clean">
<li>Lightweight WordPress &amp; Astra Builds</li>
<li>Conversion-Focused Landing Pages</li>
<li>Mobile-First UX &amp; Lead Capture</li>
</ul>
<!-- /wp:list -->
<!-- wp:paragraph -->
<p><a class="ap-card-link" href="{$contact_url}">Plan Your Website →</a></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--blue","layout":{"type":"constrained","contentSize":"900px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--blue">
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Not Sure Which Service Fits Best?</h2>
<!-- /wp:heading -->
<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center">Tell us your current goals and we will recommend a focused, no-fluff action plan.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons {"layout":{"type":"flex","justifyContent":"center"},"style":{"spacing":{"margin":{"top":"20px"}}}} -->
<div class="wp-block-buttons" style="margin-top:20px">
<!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="{$contact_url}" style="background-color:#ffffff;color:#0B63CE">Request a Custom Proposal</a></div>
<!-- /wp:button -->
</div>
<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
HTML
		),

		'our-work'   => array(
			'title'   => 'Our Work',
			'slug'    => 'our-work',
			'content' => <<<HTML
<!-- wp:group {"align":"full","className":"ap-hero","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-hero">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">Case Studies</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Work That Speaks in Measurable Growth.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-hero-sub"} -->
<p class="ap-hero-sub">Explore how we help B2B SaaS, D2C, and lifestyle brands turn positioning and performance marketing into lasting market share.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-dark-section","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-dark-section">
<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-case-card"} -->
<div class="wp-block-column ap-case-card">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Apex Dynamics case study"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">B2B Enterprise SaaS</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Apex Dynamics</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">+240% Inbound Demos</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Complete brand refresh, high-speed web rebuild, and a 40-keyword semantic SEO cluster that tripled demo pipeline in 4 months.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-case-card"} -->
<div class="wp-block-column ap-case-card">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Luminary Studio D2C case study"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">D2C Consumer Goods</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Luminary Studio</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">4.8x Meta ROAS</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Short-form creative testing sprint and tailored landing pages that dropped CAC by 38% and scaled monthly ad spend 3.5x.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"},"margin":{"top":"24px"}}}} -->
<div class="wp-block-columns" style="margin-top:24px">
<!-- wp:column {"className":"ap-case-card"} -->
<div class="wp-block-column ap-case-card">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="NovaWave Tech FinTech case study"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">FinTech Capital Markets</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">NovaWave Tech</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">1.2M+ Impressions</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Authoritative brand positioning, corporate web flagship, and launch campaign ahead of an oversubscribed Series A round.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-case-card"} -->
<div class="wp-block-column ap-case-card">
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&amp;fit=crop&amp;w=900&amp;q=80" alt="Solstice Living luxury home brand case study"/></figure>
<!-- /wp:image -->
<!-- wp:group {"className":"ap-case-body"} -->
<div class="wp-block-group ap-case-body">
<!-- wp:paragraph {"className":"ap-case-tag"} -->
<p class="ap-case-tag">Architectural &amp; Home Goods</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Solstice Living</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-case-metric"} -->
<p class="ap-case-metric">94% Brand Recall</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Tactile packaging system and editorial e-commerce launch that sold out initial inventory in 22 days without discounting.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:group {"className":"ap-section-header has-text-align-center"} -->
<div class="wp-block-group ap-section-header has-text-align-center">
<!-- wp:paragraph {"align":"center","className":"ap-eyebrow"} -->
<p class="has-text-align-center ap-eyebrow">Client Reviews</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"textAlign":"center"} -->
<h2 class="wp-block-heading has-text-align-center">Trusted by Growth-Minded Leaders</h2>
<!-- /wp:heading -->
</div>
<!-- /wp:group -->

<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"24px","left":"24px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"className":"ap-quote-card"} -->
<div class="wp-block-column ap-quote-card">
<!-- wp:paragraph {"className":"ap-stars"} -->
<p class="ap-stars">★★★★★</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">“Appeereo delivered what three other agencies failed to do: they understood our technical product and gave us a digital presence that tripled inbound demos.”</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Marcus Vance</strong><br><span class="ap-muted">CCO, Apex Dynamics</span></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-quote-card"} -->
<div class="wp-block-column ap-quote-card">
<!-- wp:paragraph {"className":"ap-stars"} -->
<p class="ap-stars">★★★★★</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">“Their creative testing engine unlocked profitability on Meta. We went from stressing about CAC to scaling our budget with total confidence.”</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Elena Rostova</strong><br><span class="ap-muted">Founder, Luminary Studio</span></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->

<!-- wp:column {"className":"ap-quote-card"} -->
<div class="wp-block-column ap-quote-card">
<!-- wp:paragraph {"className":"ap-stars"} -->
<p class="ap-stars">★★★★★</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph {"className":"ap-muted"} -->
<p class="ap-muted">“The brand identity and fast web platform Appeereo built gave our team the credibility of an established category leader.”</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Siddharth Mehta</strong><br><span class="ap-muted">Co-Founder, NovaWave Tech</span></p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->
HTML
		),

		'blog'       => array(
			'title'   => 'Blog',
			'slug'    => 'blog',
			'content' => <<<HTML
<!-- wp:group {"align":"full","className":"ap-hero","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-hero">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">Appeereo Insights</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Digital Growth Playbooks &amp; Agency Notes.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-hero-sub"} -->
<p class="ap-hero-sub">Actionable frameworks on SEO, paid media creative testing, brand positioning, and fast web architecture.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:latest-posts {"postsToShow":6,"displayPostContent":true,"excerptLength":24,"displayPostDate":true,"displayFeaturedImage":true,"featuredImageSizeSlug":"medium_large","className":"ap-blog-grid"} /-->
</div>
<!-- /wp:group -->
HTML
		),

		'contact-us' => array(
			'title'   => 'Contact Us',
			'slug'    => 'contact-us',
			'content' => <<<HTML
<!-- wp:group {"align":"full","className":"ap-hero","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-hero">
<!-- wp:paragraph {"className":"ap-eyebrow ap-eyebrow--dark"} -->
<p class="ap-eyebrow ap-eyebrow--dark">Get in Touch</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Let’s Talk About Growing Your Brand.</h1>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-hero-sub"} -->
<p class="ap-hero-sub">Share your goals below and our strategy team will reply within 24 business hours with clear next steps.</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","className":"ap-section ap-section--light","layout":{"type":"constrained","contentSize":"1180px"}} -->
<div class="wp-block-group alignfull ap-section ap-section--light">
<!-- wp:columns {"style":{"spacing":{"blockGap":{"top":"28px","left":"36px"}}}} -->
<div class="wp-block-columns">
<!-- wp:column {"width":"40%"} -->
<div class="wp-block-column" style="flex-basis:40%">
<!-- wp:group {"className":"ap-contact-box"} -->
<div class="wp-block-group ap-contact-box">
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Direct Contact</h3>
<!-- /wp:heading -->
<!-- wp:paragraph {"className":"ap-muted--dark"} -->
<p class="ap-muted--dark">Prefer a quick conversation? Reach our studio directly via phone, WhatsApp, or email.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Phone / WhatsApp</strong><br><a href="tel:+918107190955">+91 81071 90955</a></p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Email</strong><br><a href="mailto:sakshamffdl@gmail.com">sakshamffdl@gmail.com</a></p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Operations Hub</strong><br>Jaipur / Delhi NCR, India</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Office Hours</strong><br>Monday – Saturday, 10:00 AM – 7:00 PM IST</p>
<!-- /wp:paragraph -->
</div>
<!-- /wp:group -->
</div>
<!-- /wp:column -->

<!-- wp:column {"width":"60%"} -->
<div class="wp-block-column" style="flex-basis:60%">
<!-- wp:shortcode -->
[appeereo_contact_form]
<!-- /wp:shortcode -->
</div>
<!-- /wp:column -->
</div>
<!-- /wp:columns -->
</div>
<!-- /wp:group -->
HTML
		),
	);
}

/**
 * Return starter blog posts so the Blogs section is populated immediately on setup.
 *
 * @return array
 */
function appeereo_get_starter_posts_data() {
	return array(
		array(
			'title'    => 'The 2026 SEO Blueprint: Why Semantic Intent Beats Keyword Stuffing',
			'slug'     => '2026-seo-blueprint-semantic-intent',
			'category' => 'Search & SEO',
			'excerpt'  => 'How modern search engines reward topical authority, clean technical structure, and genuinely helpful content hubs.',
			'content'  => <<<HTML
<!-- wp:paragraph -->
<p>The era of publishing thin 500-word articles for arbitrary keyword variations is over. Modern search algorithms evaluate domain-wide topical authority, user satisfaction, and technical performance.</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">1. Build Topic Clusters Around Buyer Intent</h3>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Organize your site around core service pillars supported by deep guides that answer real customer questions, pricing comparisons, and implementation hurdles.</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">2. Keep Technical Foundations Lightweight</h3>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>A fast WordPress Astra site with clean semantic headings, compressed images, and minimal plugins consistently outranks bloated templates on mobile search.</p>
<!-- /wp:paragraph -->
HTML
		),
		array(
			'title'    => 'How to Scale Paid Social ROAS Without Doubling Your Ad Budget',
			'slug'     => 'scale-paid-social-roas-creative-testing',
			'category' => 'Paid Advertising',
			'excerpt'  => 'A practical 3-step creative testing loop to find winning ad hooks and lower customer acquisition cost on Meta.',
			'content'  => <<<HTML
<!-- wp:paragraph -->
<p>Most ad accounts stall not because of audience settings, but because of creative fatigue. On modern algorithmic ad platforms, your creative is your targeting.</p>
<!-- /wp:paragraph -->
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Test Hooks Before Scaling Spend</h3>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Isolate 3 to 4 distinct opening hooks on a controlled testing budget, promote only the winners into your primary scaling campaign, and pair every ad with a focused landing page.</p>
<!-- /wp:paragraph -->
HTML
		),
		array(
			'title'    => 'Why Brand Positioning Matters More Than a New Logo',
			'slug'     => 'why-brand-positioning-matters-more-than-logo',
			'category' => 'Branding & Design',
			'excerpt'  => 'Learn how clear differentiation, visual consistency, and crisp messaging eliminate price resistance.',
			'content'  => <<<HTML
<!-- wp:paragraph -->
<p>A visual refresh fails when it changes colors without clarifying why a customer should choose you over the alternative. Strong branding combines unmistakable visual craft with a sharp commercial promise.</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p>When your typography, color palette, and offer clarity align across your website and social channels, trust compounds automatically.</p>
<!-- /wp:paragraph -->
HTML
		),
		array(
			'title'    => 'Why Lightweight WordPress Websites Convert Better on Mobile',
			'slug'     => 'lightweight-wordpress-websites-convert-better',
			'category' => 'Web Performance',
			'excerpt'  => 'Keeping your WordPress stack lean with Astra and native Gutenberg blocks improves Core Web Vitals and lead conversion.',
			'content'  => <<<HTML
<!-- wp:paragraph -->
<p>Every extra second of mobile load time costs conversions. Choosing a clean foundation like Astra with native WordPress blocks avoids heavy page-builder bloat while keeping every section easy for your team to edit.</p>
<!-- /wp:paragraph -->
HTML
		),
	);
}
