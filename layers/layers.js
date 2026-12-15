var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_TutupanLahan_1 = new ol.format.GeoJSON();
var features_TutupanLahan_1 = format_TutupanLahan_1.readFeatures(json_TutupanLahan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TutupanLahan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TutupanLahan_1.addFeatures(features_TutupanLahan_1);
var lyr_TutupanLahan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TutupanLahan_1, 
                style: style_TutupanLahan_1,
                popuplayertitle: 'Tutupan Lahan',
                interactive: true,
    title: 'Tutupan Lahan<br />\
    <img src="styles/legend/TutupanLahan_1_0.png" /> Empang<br />\
    <img src="styles/legend/TutupanLahan_1_1.png" /> Hutan<br />\
    <img src="styles/legend/TutupanLahan_1_2.png" /> kebun<br />\
    <img src="styles/legend/TutupanLahan_1_3.png" /> Kebun<br />\
    <img src="styles/legend/TutupanLahan_1_4.png" /> ladang<br />\
    <img src="styles/legend/TutupanLahan_1_5.png" /> Ladang<br />\
    <img src="styles/legend/TutupanLahan_1_6.png" /> Pasir<br />\
    <img src="styles/legend/TutupanLahan_1_7.png" /> Permukiman<br />\
    <img src="styles/legend/TutupanLahan_1_8.png" /> Perumahan<br />\
    <img src="styles/legend/TutupanLahan_1_9.png" /> Sawah  Irigasi<br />\
    <img src="styles/legend/TutupanLahan_1_10.png" /> Sawah Irigaasi<br />\
    <img src="styles/legend/TutupanLahan_1_11.png" /> sawah Irigasi<br />\
    <img src="styles/legend/TutupanLahan_1_12.png" /> Sawah irigasi<br />\
    <img src="styles/legend/TutupanLahan_1_13.png" /> Sawah Irigasi<br />\
    <img src="styles/legend/TutupanLahan_1_14.png" /> Tanah Kosong<br />\
    <img src="styles/legend/TutupanLahan_1_15.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_TutupanLahan_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_TutupanLahan_1];
lyr_TutupanLahan_1.set('fieldAliases', {'id': 'id', 'Tutupan La': 'Tutupan La', 'Nilai CP': 'Nilai CP', });
lyr_TutupanLahan_1.set('fieldImages', {'id': 'TextEdit', 'Tutupan La': 'TextEdit', 'Nilai CP': 'TextEdit', });
lyr_TutupanLahan_1.set('fieldLabels', {'id': 'no label', 'Tutupan La': 'inline label - always visible', 'Nilai CP': 'no label', });
lyr_TutupanLahan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});