import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { StyleSheet } from "react-native-web";
import { Head, IndexPage } from "./IndexPage";

export function renderStaticPage() {
  const body = renderToStaticMarkup(<IndexPage />);
  const { id, textContent } = StyleSheet.getSheet();

  return {
    head: renderToStaticMarkup(
      <>
        <Head />
        <style id={id}>{`@layer react-native { ${textContent} }`}</style>
      </>,
    ),
    body,
  };
}
