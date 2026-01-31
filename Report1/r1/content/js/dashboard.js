/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 99.9786734911495, "KoPercent": 0.021326508850501174};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7588165934183728, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.49322362052274926, 500, 1500, "01_open_url-40"], "isController": false}, {"data": [1.0, 500, 1500, "06_click_product_id-47"], "isController": false}, {"data": [1.0, 500, 1500, "06_click_add_cart-49"], "isController": false}, {"data": [1.0, 500, 1500, "03_click_on_category-181"], "isController": false}, {"data": [1.0, 500, 1500, "06_add_cart"], "isController": true}, {"data": [0.5, 500, 1500, "01_open_url-23"], "isController": false}, {"data": [1.0, 500, 1500, "04_click_on_productID-182"], "isController": false}, {"data": [1.0, 500, 1500, "05_click_on_itemID-183"], "isController": false}, {"data": [1.0, 500, 1500, "09_signout-189-1"], "isController": false}, {"data": [1.0, 500, 1500, "07_signout-50-1"], "isController": false}, {"data": [1.0, 500, 1500, "07_signout-50-0"], "isController": false}, {"data": [1.0, 500, 1500, "09_signout-189-0"], "isController": false}, {"data": [1.0, 500, 1500, "03_click_on_category"], "isController": true}, {"data": [1.0, 500, 1500, "03_Click_product_id"], "isController": true}, {"data": [1.0, 500, 1500, "05_click_category-46"], "isController": false}, {"data": [1.0, 500, 1500, "07_checkout"], "isController": true}, {"data": [0.8888888888888888, 500, 1500, "04_click_login"], "isController": true}, {"data": [1.0, 500, 1500, "07_checkout-185"], "isController": false}, {"data": [1.0, 500, 1500, "06_click_item_id"], "isController": true}, {"data": [0.5, 500, 1500, "01_open_url-165"], "isController": false}, {"data": [1.0, 500, 1500, "06_add_cart-184"], "isController": false}, {"data": [1.0, 500, 1500, "06_click_product_id"], "isController": true}, {"data": [1.0, 500, 1500, "02_clickOn_signin"], "isController": true}, {"data": [1.0, 500, 1500, "05_click_category"], "isController": true}, {"data": [1.0, 500, 1500, "06_click_add_cart"], "isController": true}, {"data": [1.0, 500, 1500, "07_checkout-186"], "isController": false}, {"data": [1.0, 500, 1500, "09_signout-189"], "isController": false}, {"data": [1.0, 500, 1500, "04_click_on_productID"], "isController": true}, {"data": [1.0, 500, 1500, "05_click_on_itemID"], "isController": true}, {"data": [1.0, 500, 1500, "02_Click_category"], "isController": true}, {"data": [1.0, 500, 1500, "07_signout-50"], "isController": false}, {"data": [1.0, 500, 1500, "02_clickOn_signin-34"], "isController": false}, {"data": [1.0, 500, 1500, "09_signout"], "isController": true}, {"data": [0.9962705121829936, 500, 1500, "02_search-41"], "isController": false}, {"data": [1.0, 500, 1500, "06_click_item_id-48"], "isController": false}, {"data": [1.0, 500, 1500, "04_click_login-43-1"], "isController": false}, {"data": [1.0, 500, 1500, "04_click_login-43-0"], "isController": false}, {"data": [1.0, 500, 1500, "07_signout"], "isController": true}, {"data": [1.0, 500, 1500, "04_Click_Item_id"], "isController": true}, {"data": [0.9963199214916585, 500, 1500, "02_search"], "isController": true}, {"data": [0.875, 500, 1500, "04_click_login-43"], "isController": false}, {"data": [0.49484092863284607, 500, 1500, "01_open_url"], "isController": true}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 4689, 1, 0.021326508850501174, 598.5416933248025, 0, 21029, 290.0, 1014.0, 1063.0, 1249.1000000000004, 45.90488124840914, 190.69518140700566, 31.94584834452646], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["01_open_url-40", 2066, 1, 0.0484027105517909, 996.3330106485962, 848, 21029, 957.0, 1066.0, 1121.0, 1871.8999999999978, 20.225951089616824, 98.87622174999511, 10.432533839430814], "isController": false}, {"data": ["06_click_product_id-47", 10, 0, 0.0, 241.80000000000004, 221, 265, 247.0, 263.8, 265.0, 265.0, 0.1654861984510492, 0.6777500186171973, 0.10701656309988747], "isController": false}, {"data": ["06_click_add_cart-49", 8, 0, 0.0, 244.125, 230, 264, 243.0, 264.0, 264.0, 264.0, 0.29914370115544253, 1.4230505412631345, 0.19156590042254049], "isController": false}, {"data": ["03_click_on_category-181", 2, 0, 0.0, 240.0, 239, 241, 240.0, 241.0, 241.0, 241.0, 0.044723719224490706, 0.1685874572329435, 0.02753740719828261], "isController": false}, {"data": ["06_add_cart", 1, 0, 0.0, 228.0, 228, 228, 228.0, 228.0, 228.0, 228.0, 4.385964912280701, 20.859032346491226, 2.8097587719298245], "isController": true}, {"data": ["01_open_url-23", 16, 0, 0.0, 996.9375000000001, 870, 1232, 973.5, 1169.0, 1232.0, 1232.0, 0.19102424814049834, 0.9921508434914457, 0.10288073520457502], "isController": false}, {"data": ["04_click_on_productID-182", 2, 0, 0.0, 235.5, 223, 248, 235.5, 248.0, 248.0, 248.0, 0.04472471935238606, 0.18195623127152374, 0.028935670479448988], "isController": false}, {"data": ["05_click_on_itemID-183", 1, 0, 0.0, 225.0, 225, 225, 225.0, 225.0, 225.0, 225.0, 4.444444444444445, 17.330729166666668, 2.8472222222222223], "isController": false}, {"data": ["09_signout-189-1", 1, 0, 0.0, 237.0, 237, 237, 237.0, 237.0, 237.0, 237.0, 4.219409282700422, 20.800369198312236, 2.5670820147679327], "isController": false}, {"data": ["07_signout-50-1", 8, 0, 0.0, 235.375, 222, 246, 238.5, 246.0, 246.0, 246.0, 0.2992556016907941, 1.4752365989600869, 0.18469681666853702], "isController": false}, {"data": ["07_signout-50-0", 8, 0, 0.0, 231.00000000000003, 219, 244, 229.0, 244.0, 244.0, 244.0, 0.2994572337638031, 0.06726090211491671, 0.1874532098072244], "isController": false}, {"data": ["09_signout-189-0", 1, 0, 0.0, 236.0, 236, 236, 236.0, 236.0, 236.0, 236.0, 4.237288135593221, 0.9517346398305085, 2.6152012711864407], "isController": false}, {"data": ["03_click_on_category", 2, 0, 0.0, 240.0, 239, 241, 240.0, 241.0, 241.0, 241.0, 0.044654818254889705, 0.1683277328748772, 0.027494983310261678], "isController": true}, {"data": ["03_Click_product_id", 211, 0, 0.0, 234.30331753554492, 0, 361, 239.0, 260.0, 270.79999999999995, 358.9599999999999, 2.512144013715592, 9.464908116249166, 1.570485321518716], "isController": true}, {"data": ["05_click_category-46", 12, 0, 0.0, 250.91666666666666, 220, 347, 242.0, 323.30000000000007, 347.0, 347.0, 0.1760821716801174, 0.6906295854732207, 0.10847510088041085], "isController": false}, {"data": ["07_checkout", 2, 0, 0.0, 226.5, 224, 229, 226.5, 229.0, 229.0, 229.0, 0.3650301149844862, 1.8394095637890127, 0.3382945108596459], "isController": true}, {"data": ["04_click_login", 18, 0, 0.0, 430.88888888888886, 0, 539, 487.0, 514.7, 539.0, 539.0, 0.21713430963352554, 1.023660100364303, 0.3134499626046467], "isController": true}, {"data": ["07_checkout-185", 1, 0, 0.0, 224.0, 224, 224, 224.0, 224.0, 224.0, 224.0, 4.464285714285714, 24.42714146205357, 2.8076171875], "isController": false}, {"data": ["06_click_item_id", 10, 0, 0.0, 202.70000000000002, 0, 370, 233.5, 358.30000000000007, 370.0, 370.0, 0.16609640235192508, 0.5198947156429592, 0.08509196550177722], "isController": true}, {"data": ["01_open_url-165", 2, 0, 0.0, 966.5, 922, 1011, 966.5, 1011.0, 1011.0, 1011.0, 0.04399956000439996, 0.22852701160488395, 0.023697028654713452], "isController": false}, {"data": ["06_add_cart-184", 1, 0, 0.0, 228.0, 228, 228, 228.0, 228.0, 228.0, 228.0, 4.385964912280701, 20.859032346491226, 2.8097587719298245], "isController": false}, {"data": ["06_click_product_id", 12, 0, 0.0, 201.50000000000003, 0, 265, 239.0, 261.40000000000003, 265.0, 265.0, 0.17670966601873123, 0.6030965147699829, 0.09522879299935207], "isController": true}, {"data": ["02_clickOn_signin", 18, 0, 0.0, 244.0, 219, 269, 244.5, 267.2, 269.0, 269.0, 0.21658564759108628, 0.8661075798960388, 0.12944376594311016], "isController": true}, {"data": ["05_click_category", 14, 0, 0.0, 215.07142857142856, 0, 347, 240.0, 307.5, 347.0, 347.0, 0.18478920831023468, 0.6212402820675272, 0.09757633279216493], "isController": true}, {"data": ["06_click_add_cart", 8, 0, 0.0, 244.125, 230, 264, 243.0, 264.0, 264.0, 264.0, 0.2989983555090447, 1.422359120384213, 0.19147282385259382], "isController": true}, {"data": ["07_checkout-186", 1, 0, 0.0, 229.0, 229, 229, 229.0, 229.0, 229.0, 229.0, 4.366812227074235, 20.1154817139738, 5.347639192139738], "isController": false}, {"data": ["09_signout-189", 1, 0, 0.0, 474.0, 474, 474, 474.0, 474.0, 474.0, 474.0, 2.109704641350211, 10.874044040084389, 2.5856243407173], "isController": false}, {"data": ["04_click_on_productID", 2, 0, 0.0, 235.5, 223, 248, 235.5, 248.0, 248.0, 248.0, 0.04471472008585226, 0.18191555066177786, 0.028929201227419064], "isController": true}, {"data": ["05_click_on_itemID", 2, 0, 0.0, 112.5, 0, 225, 112.5, 225.0, 225.0, 225.0, 0.044948870659624676, 0.08763712917181707, 0.01439768513316103], "isController": true}, {"data": ["02_Click_category", 226, 0, 0.0, 236.9469026548673, 0, 359, 239.0, 272.3000000000001, 316.0, 354.67999999999984, 2.459730082716587, 8.859721919895517, 1.4621440669895516], "isController": true}, {"data": ["07_signout-50", 8, 0, 0.0, 466.875, 443, 489, 468.5, 489.0, 489.0, 489.0, 0.2967248989280813, 1.5294082192797005, 0.36887773079633546], "isController": false}, {"data": ["02_clickOn_signin-34", 18, 0, 0.0, 244.0, 219, 269, 244.5, 267.2, 269.0, 269.0, 0.21649707728945658, 0.8657533947944481, 0.1293908313487768], "isController": false}, {"data": ["09_signout", 1, 0, 0.0, 474.0, 474, 474, 474.0, 474.0, 474.0, 474.0, 2.109704641350211, 10.874044040084389, 2.5856243407173], "isController": true}, {"data": ["02_search-41", 2011, 0, 0.0, 249.39383391347621, 208, 1803, 238.0, 266.0, 290.39999999999986, 403.2799999999993, 20.752925636209778, 72.3564968505552, 18.726101418830364], "isController": false}, {"data": ["06_click_item_id-48", 8, 0, 0.0, 253.375, 221, 370, 237.0, 370.0, 370.0, 370.0, 0.2992667963489451, 1.1709105659883285, 0.19164472822834058], "isController": false}, {"data": ["04_click_login-43-1", 16, 0, 0.0, 240.3125, 222, 262, 241.0, 259.9, 262.0, 262.0, 0.21056233303064997, 1.0694674746996198, 0.1439390948451709], "isController": false}, {"data": ["04_click_login-43-0", 16, 0, 0.0, 243.62499999999997, 220, 276, 243.5, 266.2, 276.0, 276.0, 0.2106205407682384, 0.047307348024116055, 0.1980738093357555], "isController": false}, {"data": ["07_signout", 8, 0, 0.0, 466.875, 443, 489, 468.5, 489.0, 489.0, 489.0, 0.29637313377542324, 1.5275951172526212, 0.36844042900011115], "isController": true}, {"data": ["04_Click_Item_id", 196, 0, 0.0, 232.2142857142858, 0, 372, 238.5, 260.0, 269.0, 372.0, 2.508029533327362, 8.95437421624077, 1.5405517425047026], "isController": true}, {"data": ["02_search", 2038, 0, 0.0, 246.0902845927384, 0, 1803, 238.0, 266.0, 290.0, 401.6599999999994, 21.022445948176266, 72.32514913571237, 18.717988526236795], "isController": true}, {"data": ["04_click_login-43", 16, 0, 0.0, 484.74999999999994, 443, 539, 488.5, 520.1, 539.0, 539.0, 0.20992967355935763, 1.1134063057625696, 0.34093071008712084], "isController": false}, {"data": ["01_open_url", 2326, 1, 0.04299226139294927, 991.4501289767843, 0, 21029, 956.0, 1065.0, 1114.0, 1859.5700000000002, 22.74683148177124, 111.28842493044418, 11.788466263593333], "isController": true}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to petstore.octoperf.com:443 [petstore.octoperf.com/78.46.109.21] failed: Connection timed out: connect", 1, 100.0, 0.021326508850501174], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 4689, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to petstore.octoperf.com:443 [petstore.octoperf.com/78.46.109.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["01_open_url-40", 2066, 1, "Non HTTP response code: org.apache.http.conn.HttpHostConnectException/Non HTTP response message: Connect to petstore.octoperf.com:443 [petstore.octoperf.com/78.46.109.21] failed: Connection timed out: connect", 1, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
