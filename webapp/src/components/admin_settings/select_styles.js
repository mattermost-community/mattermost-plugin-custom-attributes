// Copyright (c) 2015-present Mattermost, Inc. All Rights Reserved.
// See LICENSE.txt for license information.

const centerChannelBg = 'var(--center-channel-bg, #FFF)';
const centerChannelColor = 'var(--center-channel-color, #3F4350)';
const buttonBg = 'var(--button-bg, #1C58D9)';
const buttonColor = 'var(--button-color, #FFF)';
const centerChannelColorAlpha = (alpha) => `rgba(var(--center-channel-color-rgb, 63, 67, 80), ${alpha})`;

// selectStyles colours the react-select pickers from the theme variables,
// so they follow the user's theme in the System Console.
export const selectStyles = {
    control: (provided, state) => ({
        ...provided,
        minHeight: 34,
        backgroundColor: centerChannelBg,
        borderColor: state.isFocused ? buttonBg : centerChannelColorAlpha(0.16),
        boxShadow: state.isFocused ? `0 0 0 1px ${buttonBg}` : 'none',
        '&:hover': {
            borderColor: state.isFocused ? buttonBg : centerChannelColorAlpha(0.48),
        },
    }),
    menu: (provided) => ({
        ...provided,
        backgroundColor: centerChannelBg,
        boxShadow: `0 0 0 1px ${centerChannelColorAlpha(0.16)}, 0 4px 11px rgba(0, 0, 0, 0.1)`,
    }),
    option: (provided, state) => {
        let backgroundColor = 'transparent';
        let color = centerChannelColor;
        if (state.isSelected) {
            backgroundColor = buttonBg;
            color = buttonColor;
        } else if (state.isFocused) {
            backgroundColor = centerChannelColorAlpha(0.08);
        }

        return {
            ...provided,
            backgroundColor,
            color,
            ':active': {
                backgroundColor: state.isSelected ? buttonBg : centerChannelColorAlpha(0.16),
            },
        };
    },
    singleValue: (provided) => ({
        ...provided,
        color: centerChannelColor,
    }),
    multiValue: (provided) => ({
        ...provided,
        backgroundColor: centerChannelColorAlpha(0.08),
    }),
    multiValueLabel: (provided) => ({
        ...provided,
        color: centerChannelColor,
    }),
    multiValueRemove: (provided) => ({
        ...provided,
        color: centerChannelColorAlpha(0.56),
        ':hover': {
            backgroundColor: centerChannelColorAlpha(0.16),
            color: centerChannelColor,
        },
    }),
    input: (provided) => ({
        ...provided,
        color: centerChannelColor,
    }),
    placeholder: (provided) => ({
        ...provided,
        color: centerChannelColorAlpha(0.64),
    }),
    indicatorSeparator: (provided) => ({
        ...provided,
        backgroundColor: centerChannelColorAlpha(0.16),
    }),
    dropdownIndicator: (provided, state) => ({
        ...provided,
        color: centerChannelColorAlpha(state.isFocused ? 0.56 : 0.32),
        ':hover': {
            color: centerChannelColorAlpha(0.56),
        },
    }),
    clearIndicator: (provided, state) => ({
        ...provided,
        color: centerChannelColorAlpha(state.isFocused ? 0.56 : 0.32),
        ':hover': {
            color: centerChannelColorAlpha(0.56),
        },
    }),
    loadingIndicator: (provided) => ({
        ...provided,
        color: centerChannelColorAlpha(0.32),
    }),
    noOptionsMessage: (provided) => ({
        ...provided,
        color: centerChannelColorAlpha(0.64),
    }),
    loadingMessage: (provided) => ({
        ...provided,
        color: centerChannelColorAlpha(0.64),
    }),
};
