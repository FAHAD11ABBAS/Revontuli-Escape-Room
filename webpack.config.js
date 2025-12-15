const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
  devServer: {
    static: './dist',
    open: true,
    hot: true,
    port: 8080,
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'index.html',
      chunks: ['index'],
    }),
    new HtmlWebpackPlugin({
      template: './rooms.html',
      filename: 'rooms.html',
      chunks: ['rooms'],
    }),
    new HtmlWebpackPlugin({
      template: './pricing.html',
      filename: 'pricing.html',
      chunks: ['pricing'],
    }),
    new HtmlWebpackPlugin({
      template: './booking.html',
      filename: 'booking.html',
      chunks: ['booking'],
    }),
    new HtmlWebpackPlugin({
      template: './faq.html',
      filename: 'faq.html',
      chunks: ['faq'],
    }),
    new HtmlWebpackPlugin({
      template: './contact.html',
      filename: 'contact.html',
      chunks: ['contact'],
    }),
  ],
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env']
          }
        }
      },
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif|ico)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.(mp4|webm|ogg|mp3|wav|flac|aac)(\?.*)?$/i,
        type: 'asset/resource',
      },
    ],
  },
};