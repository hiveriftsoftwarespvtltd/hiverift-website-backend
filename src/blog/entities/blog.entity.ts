import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BlogDocument = Blog & Document;

@Schema({ _id: false, autoCreate: false })
export class BlogTableData {
  @Prop({ type: [String], default: [] })
  headers!: string[];

  @Prop({ type: [[String]], default: [] })
  rows!: string[][];

  @Prop({ required: false })
  caption?: string;
}
export const BlogTableDataSchema = SchemaFactory.createForClass(BlogTableData);

@Schema({ _id: false, autoCreate: false })
export class BlogFaqItem {
  @Prop({ required: true })
  question!: string;

  @Prop({ required: true })
  answer!: string;
}
export const BlogFaqItemSchema = SchemaFactory.createForClass(BlogFaqItem);

@Schema({ _id: false, autoCreate: false })
export class BlogSection {
  @Prop({ required: true })
  heading!: string;

  @Prop({ required: true })
  text!: string;

  @Prop({ type: [String], default: [] })
  pointers?: string[];

  @Prop({ type: BlogTableDataSchema, required: false })
  table?: BlogTableData;

  @Prop({ required: false })
  imageUrl?: string;

  @Prop({ required: false })
  imageAlt?: string;

  @Prop({ required: false })
  imageCaption?: string;
}
export const BlogSectionSchema = SchemaFactory.createForClass(BlogSection);

@Schema({ _id: false, autoCreate: false })
export class BlogSeoDetail {
  @Prop({ required: false })
  metaTitle?: string;

  @Prop({ required: false })
  metaDescription?: string;

  @Prop({ required: false })
  focusKeyword?: string;

  @Prop({ required: false })
  canonicalUrl?: string;

  @Prop({ required: false })
  ogTitle?: string;

  @Prop({ required: false })
  ogDescription?: string;

  @Prop({ required: false })
  ogImage?: string;
}
export const BlogSeoDetailSchema = SchemaFactory.createForClass(BlogSeoDetail);

@Schema({ _id: false, autoCreate: false })
export class BlogContentDetail {
  @Prop({ required: true })
  intro!: string;

  @Prop({ type: [String], default: [] })
  keyTakeaways!: string[];

  @Prop({ type: [BlogSectionSchema], default: [] })
  sections!: BlogSection[];

  @Prop({ type: BlogTableDataSchema, required: false })
  table?: BlogTableData;

  @Prop({ type: [BlogFaqItemSchema], default: [] })
  faqs?: BlogFaqItem[];

  @Prop({ required: false })
  quote?: string;

  @Prop({ required: true })
  conclusion!: string;
}
export const BlogContentDetailSchema =
  SchemaFactory.createForClass(BlogContentDetail);

@Schema({
  timestamps: true,
  collection: 'blogs',
  autoCreate: false,
  autoIndex: false,
})
export class Blog {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: false })
  slug?: string;

  @Prop({ required: true })
  desc!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ required: false, default: '4 min read' })
  readTime?: string;

  @Prop({ required: true, default: 'HiveRift Team' })
  author!: string;

  @Prop({ required: false, default: 'Tech & Product Strategy' })
  authorRole?: string;

  @Prop({ required: true })
  image!: string;

  @Prop({ required: false, default: '' })
  imageAlt?: string;

  @Prop({ required: false, default: '' })
  imageTitle?: string;

  @Prop({ required: false, default: '' })
  imageCaption?: string;

  @Prop({ type: BlogSeoDetailSchema, required: false })
  seo?: BlogSeoDetail;

  @Prop({ type: [BlogFaqItemSchema], default: [] })
  faqs?: BlogFaqItem[];

  @Prop({ type: BlogContentDetailSchema, required: true })
  content!: BlogContentDetail;

  @Prop({ required: false, default: true })
  isPublished?: boolean;
}

export const BlogSchema = SchemaFactory.createForClass(Blog);
BlogSchema.set('autoCreate', false);
BlogSchema.set('autoIndex', false);
