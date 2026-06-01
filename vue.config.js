// vue.config.js配置
const path = require('path')
const time = new Date().getTime();
const packageName = require('./package.json').name;

// gzip压缩插件
const CompressionWebpackPlugin = require('compression-webpack-plugin')

// 图形化打包详情
// const BundleAnalyzer = require('webpack-bundle-analyzer').BundleAnalyzerPlugin

function resolve(dir) {
  return path.join(__dirname, dir)
}

module.exports = {
  // 是否触发eslint检查
  lintOnSave: false,
  publicPath: '/',
  // 打包文件的出口
  outputDir: 'dist',
  // 放置生成的css和js和img和fonts的目录
  assetsDir: 'static',
  // 存放index.html模板的路径
  indexPath: 'index.html',
  productionSourceMap: false,
  runtimeCompiler: true,
  chainWebpack: config => {
    const oneOfsMap = config.module.rule("scss").oneOfs.store;
    oneOfsMap.forEach((item) => {
      item
        .use("sass-resources-loader")
        .loader("sass-resources-loader")
        .options({
          resources: "./src/assets/systemcss/preview.scss",
        })
        .end();
    });

    // 移除prefetch插件，避免加载多余的资源
    config.plugins.delete('prefetch')

    // 定义文件夹的路径
    config.resolve.alias
      .set('@', resolve('src'))
      .set('~', resolve('.'))
      .set('lowCodeComponentProps', resolve('src/config/lowCodeComponentProps.js'))

    // 压缩响应的app.json返回的代码压缩
    // config.optimization.minimize(true)

    // 生产环境配置
    if (process.env.NODE_ENV === 'production') {
      // 代码压缩去除console.log
      config.optimization.minimizer('terser').tap((args) => {
        args[0].terserOptions.compress.drop_console = true;
        args[0].terserOptions.compress.drop_debugger = true;
        return args;
      });
      config.plugin('preload').tap(() => [{
        rel: 'preload',
        include: 'initial',
        fileBlacklist: [/\.map$/, /hot-update\.js$/, /runtime\..*\.js$/],
      }, ]);
    }

    config.when(process.env.NODE_ENV !== 'development',
      config => {
        config
          .plugin('ScriptExtHtmlWebpackPlugin')
          .after('html')
          .use('script-ext-html-webpack-plugin', [{
            inline: /runtime\..*\.js$/
          }])
          .end()
        config
          .optimization.splitChunks({
            chunks: 'all',
            cacheGroups: {
              libs: {
                name: 'chunk-libs',
                test: /[\\/]node_modules[\\/]/,
                priority: 10,
                chunks: 'initial' // only package third parties that are initially dependent
              },
              elementUI: {
                name: 'chunk-elementUI', // split elementUI into a single package
                priority: 20, // the weight needs to be larger than libs and app or it will be packaged into libs or app
                test: /[\\/]node_modules[\\/]_?element-ui(.*)/ // in order to adapt to cnpm
              },
              commons: {
                name: 'chunk-commons',
                test: resolve('src/components'), // can customize your rules
                minChunks: 3, //  minimum common number
                priority: 5,
                reuseExistingChunk: true
              },
              styles: {
                name: 'styles',
                test: /\.(sa|sc|c)ss$/,
                chunks: 'all',
                enforce: true
              },
            }
          })
        // https:// webpack.js.org/configuration/optimization/#optimizationruntimechunk
        config.optimization.runtimeChunk('single')
      }
    )
  },
  // webpack的配置
  configureWebpack: config => {
    // 开启gzip压缩
      if(process.env.NODE_ENV !== 'development'){
          config.plugins.push(
            new CompressionWebpackPlugin({
              filename: info => {
                return `${info.path}.gz${info.query}`
              },
              algorithm: 'gzip',
              threshold: 10240, // 只有大小大于该值的资源会被处理 10240
              test: /\.js$|\.html$|\.css/, //匹配文件名
              minRatio: 0.8, // 只有压缩率小于这个值的资源才会被处理
              deleteOriginalAssets: false // 删除原文件
            }),
          )
        }

    // 展示打包图形化信息
  },
  css: {
    // 定义全局scss无需引入即可使用
    extract: true,
    requireModuleExtension: true,
    sourceMap: false,
    loaderOptions: {
      scss: {
        prependData: `@import "@/assets/systemcss/config.scss";`
      },
    }
  },
  // qiankun子应用的打包构建
  configureWebpack: {
    output: {
      filename : `[name].${time}.js`,
      chunkFilename : `[name].${time}.js`,
      library: `zjequipaizjgk-[name]`,
      libraryTarget: 'umd',
      jsonpFunction: `webpackJsonp_zjequipaizjgk`,
    }
  },
  // 需要gzip压缩的文件
  devServer: {
    headers:{
      'Access-Control-Allow-Origin': 'http://localhost:8090' // 允许跨域
    },
    // host:'pms-test.zj.sgcc.com.cn',
    open: false, // 配置自动启动浏览器
    proxy: {
      '/api': {
        target:"http://localhost:8090",
        changeOrigin: true,
        pathRewrite: {
          '^/api': '',
        },
      },
    },
  }
}