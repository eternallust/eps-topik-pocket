import { typography } from '@themes';
import React from 'react';
import { Text as RNText, TextProps as RNTextProps } from 'react-native';

type TypographyVariant = 
  | 'headline-large'
  | 'headline-medium'
  | 'headline-small'
  | 'headline-extraSmall'
  | 'title-large'
  | 'title-medium'
  | 'title-small'
  | 'title-extraSmall'
  | 'label-large'
  | 'label-medium'
  | 'label-small'
  | 'body-large'
  | 'body-medium'
  | 'body-small';

interface TextProps extends RNTextProps {
  variant?: TypographyVariant;
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({ 
  variant = 'body-medium', 
  style, 
  children, 
  ...props 
}) => {
  const getTypographyStyle = () => {
    const [category, size] = variant.split('-') as [
      keyof typeof typography,
      'large' | 'medium' | 'small' | 'extraSmall'
    ];
    const categoryStyles = typography[category] as any;
    return categoryStyles?.[size] || typography.body.medium;
  };

  return (
    <RNText style={[getTypographyStyle(), style]} {...props}>
      {children}
    </RNText>
  );
};
