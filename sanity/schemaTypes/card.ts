import {defineField, defineType} from 'sanity'

export const card = defineType({
  name: 'card',
  title: 'Card',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          {title: 'Pokemon', value: 'pokemon'},
          {title: 'Magic: The Gathering', value: 'mtg'},
          {title: 'Yu-Gi-Oh!', value: 'yugioh'},
          {title: 'Baseball', value: 'baseball'},
          {title: 'Basketball', value: 'basketball'},
          {title: 'Football', value: 'football'},
          {title: 'Hockey', value: 'hockey'},
          {title: 'Soccer', value: 'soccer'},
          {title: 'Golf', value: 'golf'},
          {title: 'Tennis', value: 'tennis'},
          {title: 'Other', value: 'other'},
        ],
        layout: 'dropdown',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gradingSystem',
      title: 'Grading System',
      type: 'string',
      options: {
        list: [
          {title: 'PSA (Professional Sports Authenticator)', value: 'psa'},
          {title: 'BGS (Beckett Grading Services)', value: 'bgs'},
          {title: 'SGC (Sportscard Guaranty Company)', value: 'sgc'},
          {title: 'CGC (Certified Guaranty Company)', value: 'cgc'},
          {title: 'None / Raw', value: 'none'},
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'grade',
      title: 'Grade',
      type: 'number',
      description: 'Grade from 1-10 (leave empty if ungraded)',
      validation: (Rule) => Rule.min(1).max(10),
    }),
    defineField({
      name: 'gradeSubgrades',
      title: 'Subgrades (BGS/SGC)',
      type: 'object',
      description: 'Optional detailed subgrades for BGS/SGC cards',
      fields: [
        defineField({
          name: 'centering',
          title: 'Centering',
          type: 'number',
          validation: (Rule) => Rule.min(1).max(10),
        }),
        defineField({
          name: 'corners',
          title: 'Corners',
          type: 'number',
          validation: (Rule) => Rule.min(1).max(10),
        }),
        defineField({
          name: 'edges',
          title: 'Edges',
          type: 'number',
          validation: (Rule) => Rule.min(1).max(10),
        }),
        defineField({
          name: 'surface',
          title: 'Surface',
          type: 'number',
          validation: (Rule) => Rule.min(1).max(10),
        }),
      ],
    }),
    defineField({
      name: 'condition',
      title: 'Card Condition',
      type: 'string',
      options: {
        list: [
          {title: 'Mint', value: 'mint'},
          {title: 'Near Mint', value: 'near_mint'},
          {title: 'Lightly Played', value: 'lightly_played'},
          {title: 'Moderately Played', value: 'moderately_played'},
          {title: 'Heavily Played', value: 'heavily_played'},
          {title: 'Poor', value: 'poor'},
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'rarity',
      title: 'Rarity',
      type: 'string',
      options: {
        list: [
          {title: 'Common', value: 'common'},
          {title: 'Uncommon', value: 'uncommon'},
          {title: 'Rare', value: 'rare'},
          {title: 'Super Rare', value: 'super_rare'},
          {title: 'Ultra Rare', value: 'ultra_rare'},
          {title: 'Secret Rare', value: 'secret_rare'},
        ],
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'quantity',
      title: 'Quantity Available',
      type: 'number',
      initialValue: 1,
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: 'setName',
      title: 'Set Name',
      type: 'string',
    }),
    defineField({
      name: 'cardNumber',
      title: 'Card Number',
      type: 'string',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
      price: 'price',
      category: 'category',
      grade: 'grade',
    },
    prepare(selection) {
      const {title, media, price, category, grade} = selection
      const categoryEmojis: {[key: string]: string} = {
        pokemon: '🔴',
        mtg: '⚫',
        yugioh: '🟡',
        baseball: '⚾',
        basketball: '🏀',
        football: '🏈',
        hockey: '🏒',
        soccer: '⚽',
        golf: '⛳',
        tennis: '🎾',
        other: '🎴',
      }
      const gradeText = grade ? ` [${grade}/10]` : ''
      return {
        title: title + gradeText,
        media: media,
        subtitle: `${categoryEmojis[category as string] || '🎴'} ${category} • $${price}`,
      }
    },
  },
})

